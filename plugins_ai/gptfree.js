// plugins_ai/gptfree.js

 /*
 * GPTFree - Free AI Chat Plugin
 * Developer: Fix/Bmg
 * WhatsApp Channel :
 * [ https://whatsapp.com/channel/0029Vb82GRL0AgW61X3c3d0M ]
 * Telegram Channel :
 * [ https://t.me/bmg_Inc ]
 * GitHub :
 * [ https://github.com/fix-git ]
 */

import axios from 'axios';

const FIREBASE_KEY = 'AIzaSyBdU-Np8RSh1tPSsPOWg3qIm6PnVK5PQb4';
const AGENT_URL = 'https://us-central1-gptfree-2.cloudfunctions.net/agent_stream';

const UA =
  'Mozilla/5.0 (Windows NT 10.0; Win64; x64) ' +
  'AppleWebKit/537.36 Chrome/131.0.0.0 Safari/537.36';

// تخزين الجلسات (توكن + تاريخ المحادثة)
const SESSIONS = new Map();
const SESSION_TTL = 50 * 60 * 1000; // 50 دقيقة

// ==================== Token ====================

async function getFirebaseToken() {
  const response = await axios.post(
    `https://identitytoolkit.googleapis.com/v1/accounts:signUp?key=${FIREBASE_KEY}`,
    { returnSecureToken: true },
    {
      headers: {
        'Content-Type': 'application/json',
        'User-Agent': UA
      },
      timeout: 15000
    }
  );

  if (!response.data?.idToken) {
    throw new Error('فشل الحصول على التوكن');
  }

  return response.data.idToken;
}

// ==================== Session ====================

function getSession(key) {
  const session = SESSIONS.get(key);

  if (!session) return null;

  if (Date.now() - session.time > SESSION_TTL) {
    SESSIONS.delete(key);
    return null;
  }

  return session;
}

function saveSession(key, token, history = []) {
  SESSIONS.set(key, {
    token,
    history,
    time: Date.now()
  });
}

// ==================== Chat ====================

async function askGptFree(message, history = [], token) {
  const response = await axios.post(
    AGENT_URL,
    {
      message,
      images: [],
      history
    },
    {
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
        Origin: 'https://gptfree.com',
        Referer: 'https://gptfree.com/',
        'User-Agent': UA
      },
      timeout: 90000,
      responseType: 'stream'
    }
  );

  let fullText = '';

  return new Promise((resolve, reject) => {
    let buffer = '';

    response.data.on('data', (chunk) => {
      buffer += chunk.toString();

      const lines = buffer.split('\n');
      buffer = lines.pop() || '';

      for (const line of lines) {
        const trimmed = line.trim();

        if (!trimmed.startsWith('data:')) continue;
        if (trimmed.includes('keepalive')) continue;

        const raw = trimmed.replace(/^data:\s*/, '');

        if (!raw || raw === '{}') continue;

        try {
          const data = JSON.parse(raw);

          if (data.response) {
            fullText += data.response;
          }
        } catch {
          // تجاهل السطور الفاسدة
        }
      }
    });

    response.data.on('end', () => {
      resolve(fullText.trim() || 'مفيش رد');
    });

    response.data.on('error', (err) => {
      reject(err);
    });
  });
}

// ==================== Plugin ====================

export default {
  name: 'جيبت',

  aliases: [
    'gptfree',
    'جيبتفري',
    'gpt',
    'ذكاء'
  ],

  category: 'ذكاء',
  requiredRole: 'user',

  async execute(ctx) {
    const { message, sock, args } = ctx;

    if (!message?.chatId || !sock) {
      return false;
    }

    const sessionKey = message.sender || message.chatId;

    const text = Array.isArray(args)
      ? args.join(' ').trim()
      : '';

    // مسح الجلسة
    if (text === 'مسح' || text === 'clear' || text === 'reset') {
      SESSIONS.delete(sessionKey);
      return message.reply('🗑️ تم مسح جلسة المحادثة');
    }

    if (!text) {
      return message.reply(
        `🤖 *GPTFree - ذكاء اصطناعي مجاني*\n\n` +
        `📌 *الاستخدام:*\n` +
        `• \`.جيبت <سؤالك>\`\n` +
        `• \`.جيبت مسح\` ← لمسح الجلسة\n\n` +
        `💡 *أمثلة:*\n` +
        `• \`.جيبت اشرح لي الذكاء الاصطناعي\`\n` +
        `• \`.جيبت اكتب كود بايثون\`\n` +
        `• \`.جيبت ترجم الجملة دي\`\n\n` +
        `ℹ️ الجلسة تستمر حوالي 50 دقيقة`
      );
    }

    await message.react?.('🤖');

    const wait = await message.reply(
      `🤖 *جاري التفكير...*`
    );

    try {
      let session = getSession(sessionKey);
      let token;
      let history = [];

      if (session) {
        token = session.token;
        history = session.history || [];
      } else {
        token = await getFirebaseToken();
        history = [];
      }

      const reply = await askGptFree(text, history, token);

      // تحديث التاريخ
      const newHistory = [
        ...history,
        { role: 'user', content: text },
        { role: 'assistant', content: reply }
      ].slice(-10); // آخر 10 رسائل فقط

      saveSession(sessionKey, token, newHistory);

      try {
        await sock.sendMessage(message.chatId, {
          delete: wait.key
        });
      } catch {}

      await message.reply(
        `🤖 *GPTFree*\n\n` +
        `${reply}\n\n` +
        `𓂃 ࣪˖ ִֶָ⚜️ 𝑺𝑻𝑬𝑨𝑴 𝑩𝑶𝑻 ♖ ִֶָ ˖ ࣪`
      );

      await message.react?.('✅');

    } catch (error) {
      console.error('[GPTFree]', error?.message || error);

      // لو التوكن انتهى نجرب توكن جديد مرة واحدة
      if (
        error?.response?.status === 401 ||
        /token|auth|unauthorized/i.test(error?.message || '')
      ) {
        try {
          SESSIONS.delete(sessionKey);

          const newToken = await getFirebaseToken();
          const reply = await askGptFree(text, [], newToken);

          saveSession(sessionKey, newToken, [
            { role: 'user', content: text },
            { role: 'assistant', content: reply }
          ]);

          try {
            await sock.sendMessage(message.chatId, {
              delete: wait.key
            });
          } catch {}

          await message.reply(
            `🤖 *GPTFree*\n\n` +
            `${reply}\n\n` +
            `𓂃 ࣪˖ ִֶָ⚜️ 𝑺𝑻𝑬𝑨𝑴 𝑩𝑶𝑻 ♖ ִֶָ ˖ ࣪`
          );

          await message.react?.('✅');
          return true;
        } catch (retryError) {
          console.error('[GPTFree Retry]', retryError?.message || retryError);
        }
      }

      try {
        await sock.sendMessage(message.chatId, {
          delete: wait.key
        });
      } catch {}

      await message.react?.('❌');

      await message.reply(
        `❌ ${error?.message || 'حصل خطأ أثناء الاتصال'}`
      );
    }

    return true;
  }
};
