// plugins_social/spotify.js

  /*
 * YouTube Media Downloader & Spotify Search)
 * Developer: Fix/Bmg
 * WhatsApp Channel :
 * [ https://whatsapp.com/channel/0029Vb82GRL0AgW61X3c3d0M ]
 * Telegram Channel :
 * [ https://t.me/bmg_Inc ]
 * GitHub :
 * [ https://github.com/fix-git ]
 */

import axios from 'axios';
import { Jimp } from 'jimp';
import { execFile } from 'node:child_process';
import { promisify } from 'node:util';
import {
  mkdtemp,
  readFile,
  stat,
  rm,
  writeFile
} from 'node:fs/promises';
import { tmpdir } from 'node:os';
import path from 'node:path';

import {
  sendInteractive,
  listButton
} from '../services/interactive.js';

const execFileAsync = promisify(execFile);

const BASE = 'https://spotsaver.net';

const UA =
  'Mozilla/5.0 (Windows NT 10.0; Win64; x64) ' +
  'AppleWebKit/537.36 Chrome/131.0.0.0 Safari/537.36';

const HEADERS = {
  'User-Agent': UA,
  'Accept': 'application/json, text/plain, */*',
  'Accept-Language': 'en-US,en;q=0.9',
  'Origin': BASE,
  'Referer': `${BASE}/spotify-track-downloader/`
};

const CACHE = new Map();
const CACHE_TTL = 10 * 60 * 1000;

// ==================== Spotify Search ====================

async function fetchSpotify(query) {
  const params = /^https?:\/\//i.test(query)
    ? { url: query }
    : { q: query };

  const response = await axios.get(`${BASE}/api/spotify/`, {
    params,
    headers: HEADERS,
    timeout: 30000
  });

  return {
    type: response.data?.type || 'track',
    items: response.data?.items || []
  };
}

// ==================== YouTube ID ====================

async function getVideoId(title, artist) {
  const response = await axios.post(
    `${BASE}/api/get-id/`,
    { title, artist },
    {
      headers: {
        ...HEADERS,
        'Content-Type': 'application/json'
      },
      timeout: 20000
    }
  );

  const data = response.data;

  if (!data?.success || !data?.videoId) {
    throw new Error('ما لقيناش صوت على YouTube');
  }

  return {
    videoId: data.videoId,
    candidateIds: Array.isArray(data.candidateIds)
      ? data.candidateIds
      : [data.videoId]
  };
}

// ==================== Download URL ====================

async function getDownloadUrl(videoId, candidateIds, title) {
  const response = await axios.post(
    `${BASE}/api/download/`,
    {
      videoId,
      candidateIds,
      format: 'mp3',
      title,
      licenseKey: null
    },
    {
      headers: {
        ...HEADERS,
        'Content-Type': 'application/json'
      },
      timeout: 40000
    }
  );

  if (!response.data?.success || !response.data?.downloadUrl) {
    throw new Error('فشل تجهيز الرابط');
  }

  return response.data.downloadUrl;
}

// ==================== MP3 Validation ====================

function isValidMp3(buffer) {
  if (!Buffer.isBuffer(buffer) || buffer.length < 5000) {
    return false;
  }

  const hasID3 =
    buffer[0] === 0x49 &&
    buffer[1] === 0x44 &&
    buffer[2] === 0x33;

  const hasMpegFrame =
    buffer[0] === 0xFF &&
    (buffer[1] & 0xE0) === 0xE0;

  return hasID3 || hasMpegFrame;
}

// ==================== Resumable Audio Download ====================

async function downloadAudio(url) {
  console.log('[DOWNLOAD] Starting resumable download...');

  const tempDir = await mkdtemp(
    path.join(tmpdir(), 'spotify-audio-')
  );

  const tempFile = path.join(tempDir, 'audio.mp3');

  let lastError = null;

  try {
    /*
     * Attempt 1: Download from the beginning.
     * Attempt 2: Resume from the last received byte.
     * Attempt 3: Resume again, or restart if Range is unsupported.
     */

    for (let attempt = 1; attempt <= 3; attempt++) {
      const args = [
        '--location',
        '--fail',
        '--silent',
        '--show-error',
        '--connect-timeout', '20',
        '--max-time', '240',
        '--user-agent', UA,
        '--referer', `${BASE}/`,
        '--output', tempFile
      ];

      if (attempt > 1) {
        args.push('--continue-at', '-');
      }

      args.push(url);

      try {
        console.log(
          `[DOWNLOAD] Attempt ${attempt}/3`
        );

        await execFileAsync('curl', args, {
          encoding: 'utf8',
          maxBuffer: 1024 * 1024,
          timeout: 250000
        });

        const buffer = await readFile(tempFile);

        if (!isValidMp3(buffer)) {
          throw new Error(
            'الملف المستلم ليس ملف MP3 صالحًا'
          );
        }

        console.log(
          '[DOWNLOAD] Completed:',
          buffer.length,
          'bytes'
        );

        console.log(
          '[DOWNLOAD] MP3 validation successful.'
        );

        return buffer;

      } catch (error) {
        lastError = error;

        if (error.code === 'ENOENT') {
          throw new Error(
            'curl غير مثبت على الاستضافة'
          );
        }

        let partialSize = 0;

        try {
          partialSize = (await stat(tempFile)).size;
        } catch {}

        console.error(
          `[DOWNLOAD] Attempt ${attempt} failed.`
        );

        console.error(
          '[DOWNLOAD] Partial size:',
          partialSize,
          'bytes'
        );

        console.error(
          '[DOWNLOAD CURL ERROR]',
          error.message
        );

        /*
         * If the server refuses HTTP Range,
         * clear the partial file before the next attempt.
         */
        const rangeUnsupported =
          /range|byte range|server does not support/i.test(
            error.message || ''
          );

        if (rangeUnsupported) {
          try {
            await writeFile(tempFile, Buffer.alloc(0));
          } catch {}
        }
      }
    }

    let partialSize = 0;

    try {
      partialSize = (await stat(tempFile)).size;
    } catch {}

    throw new Error(
      `فشل إكمال التنزيل بعد 3 محاولات. ` +
      `وصل ${formatSize(partialSize)} فقط. ` +
      (
        lastError?.killed
          ? 'انتهت مهلة الاتصال بالخادم.'
          : 'خادم التحميل لم يُكمل إرسال الملف.'
      )
    );

  } finally {
    await rm(tempDir, {
      recursive: true,
      force: true
    }).catch(() => {});
  }
}

// ==================== Cover ====================

async function getCover(url) {
  if (!url) return null;

  try {
    const response = await axios.get(url, {
      responseType: 'arraybuffer',
      headers: {
        'User-Agent': UA
      },
      timeout: 20000
    });

    const buffer = Buffer.from(response.data);

    if (buffer.length < 500) {
      return null;
    }

    const image = await Jimp.read(buffer);

    return await image.getBuffer(
      'image/jpeg',
      { quality: 90 }
    );

  } catch (error) {
    console.error('[COVER ERROR]', error.message);
    return null;
  }
}

// ==================== Formatting ====================

function formatDuration(seconds) {
  if (!seconds) return '—';

  const minutes = Math.floor(seconds / 60);
  const secs = seconds % 60;

  return `${minutes}:${String(secs).padStart(2, '0')}`;
}

function formatSize(bytes) {
  if (!bytes) return '—';

  if (bytes < 1048576) {
    return `${(bytes / 1024).toFixed(1)} KB`;
  }

  return `${(bytes / 1048576).toFixed(1)} MB`;
}

// ==================== Download One ====================

async function downloadOne(sock, message, item) {
  await message.react?.('📀');

  const wait = await message.reply(
    `🎵 *${item.title}*\n` +
    `🚹 ${item.artist}\n\n` +
    `⚙️ *جاري التحميل...*`
  );

  try {
    console.log('[TEST 1] Requesting YouTube ID...');

    const {
      videoId,
      candidateIds
    } = await getVideoId(
      item.title,
      item.artist
    );

    console.log(
      '[TEST 1] YouTube ID received:',
      videoId
    );

    console.log('[TEST 2] Preparing download URL...');

    const downloadUrl = await getDownloadUrl(
      videoId,
      candidateIds,
      `${item.title} - ${item.artist}`
    );

    console.log('[TEST 2] Download URL received.');
    console.log('[TEST 3] Downloading MP3...');

    const audioBuffer = await downloadAudio(downloadUrl);

    console.log(
      '[TEST 3] MP3 downloaded:',
      audioBuffer.length,
      'bytes'
    );

    const cover = await getCover(item.thumbnail);

    try {
      await sock.sendMessage(
        message.chatId,
        { delete: wait.key }
      );
    } catch {}

    let caption = `🎵 *${item.title}*\n`;

    caption += `🚹 *الأسم:* ${item.artist}\n`;

    if (item.album) {
      caption += `📀 *الأختيار:* ${item.album}\n`;
    }

    if (item.duration) {
      caption +=
        `⏱️ *المدة:* ${formatDuration(item.duration)}\n`;
    }

    caption +=
      `📦 *الحجم:* ${formatSize(audioBuffer.length)}\n\n` +
      `𓂃 ࣪˖ ִֶָ⚜️ 𝑺𝑻𝑬𝑨𝑴 𝑩𝑶𝑻 ♖ ִֶָ ˖ ࣪`;

    if (cover) {
      await sock.sendMessage(
        message.chatId,
        {
          image: cover,
          mimetype: 'image/jpeg',
          caption
        },
        {
          quoted: message.raw
        }
      );
    } else {
      await message.reply(caption);
    }

    await sock.sendMessage(
      message.chatId,
      {
        audio: audioBuffer,
        mimetype: 'audio/mpeg',
        fileName: `${item.title} - ${item.artist}.mp3`,
        ptt: false
      },
      {
        quoted: message.raw
      }
    );

    await message.react?.('✅');

  } catch (error) {
    console.error(
      '[Spotify DL]',
      error?.message || error
    );

    try {
      await sock.sendMessage(
        message.chatId,
        { delete: wait.key }
      );
    } catch {}

    await message.react?.('❌');

    await message.reply(
      `❌ ${error?.message || error}`
    );
  }
}

// ==================== Download Album / Playlist ====================

async function downloadMany(
  sock,
  message,
  items,
  title,
  type
) {
  await message.react?.('🗃');

  const wait = await message.reply(
    `📦 *${title}*\n` +
    `📊 *${items.length}* صوتيات\n\n` +
    `⏳ *جاري تجهيز ZIP...*`
  );

  try {
    const JSZip = (await import('jszip')).default;
    const zip = new JSZip();

    let success = 0;

    for (let i = 0; i < items.length; i++) {
      const item = items[i];

      try {
        await sock.sendMessage(
          message.chatId,
          {
            text:
              `📦 *${title}*\n\n` +
              `📀 جاري تحميل ${i + 1}/${items.length}\n` +
              `🎵 ${item.title}`,
            edit: wait.key
          }
        );

        console.log('[TEST 1] Requesting YouTube ID...');

        const {
          videoId,
          candidateIds
        } = await getVideoId(
          item.title,
          item.artist
        );

        console.log(
          '[TEST 1] YouTube ID received:',
          videoId
        );

        console.log('[TEST 2] Preparing download URL...');

        const downloadUrl = await getDownloadUrl(
          videoId,
          candidateIds,
          `${item.title} - ${item.artist}`
        );

        const buffer = await downloadAudio(downloadUrl);

        const safeName = (
          `${String(i + 1).padStart(2, '0')} - ` +
          `${item.title} - ${item.artist}.mp3`
        )
          .replace(/[\/\\:*?"<>|]/g, '_')
          .slice(0, 150);

        zip.file(safeName, buffer);

        success++;

      } catch (error) {
        console.error(
          'Item failed:',
          item.title,
          error?.message || error
        );
      }

      await new Promise(
        resolve => setTimeout(resolve, 1000)
      );
    }

    if (!success) {
      throw new Error('فشل تحميل كل صوتيات');
    }

    const buffer = await zip.generateAsync({
      type: 'nodebuffer',
      compression: 'STORE'
    });

    const sizeMB = (
      buffer.length / 1048576
    ).toFixed(2);

    const fileName = `${type}_${Date.now()}.zip`;

    try {
      await sock.sendMessage(
        message.chatId,
        { delete: wait.key }
      );
    } catch {}

    await sock.sendMessage(
      message.chatId,
      {
        document: buffer,
        mimetype: 'application/zip',
        fileName,
        caption:
          `📦 *${title}*\n` +
          `✅ *تم التحميل:* ${success}/${items.length}\n` +
          `📁 *الحجم:* ${sizeMB} MB\n\n` +
          `𓂃 ࣪˖ ִֶָ⚜️ 𝑺𝑻𝑬𝑨𝑴 𝑩𝑶𝑻 ♖ ִֶָ ˖ ࣪`
      },
      {
        quoted: message.raw
      }
    );

    await message.react?.('✅');

  } catch (error) {
    console.error(
      '[Spotify Bulk]',
      error?.message || error
    );

    try {
      await sock.sendMessage(
        message.chatId,
        { delete: wait.key }
      );
    } catch {}

    await message.react?.('❌');

    await message.reply(
      `❌ ${error?.message || error}`
    );
  }
}

// ==================== Cache ====================

function getValidCache(key) {
  const cache = CACHE.get(key);

  if (!cache) return null;

  if (Date.now() - cache.time > CACHE_TTL) {
    CACHE.delete(key);
    return null;
  }

  return cache;
}

// ==================== Plugin ====================

export default {
  name: 'سبوتي',

  aliases: [
    'spotify',
    'سبوتيفاي'
  ],

  category: 'وسائط',
  requiredRole: 'user',

  async execute(ctx) {
    const {
      message,
      sock,
      args
    } = ctx;

    if (!message?.chatId || !sock) {
      return false;
    }

    const cacheKey =
      message.sender || message.chatId;

    const text = Array.isArray(args)
      ? args.join(' ').trim()
      : '';

    if (!text) {
      return message.reply(
        `🎵 *Spotify Downloader*\n\n` +
        `📌 *الاستخدام:*\n` +
        `• \`.سبوتيفاي <اسم صوت>\`\n` +
        `• \`.سبوتيفاي <رابط Spotify>\`\n\n` +
        `💡 *أمثلة:*\n` +
        `• \`.سبوتيفاي imagine dragons\`\n` +
        `• \`.سبوتيفاي عمرو دياب\`\n` +
        `• \`.سبوتيفاي https://open.spotify.com/track/...`
      );
    }

    // Download selected result
    if (text.startsWith('dl_')) {
      const index = Number.parseInt(
        text.slice(3),
        10
      );

      const cache = getValidCache(cacheKey);

      if (
        !cache ||
        !Number.isInteger(index) ||
        index < 0 ||
        !cache.items[index]
      ) {
        await message.react?.('❌');

        return message.reply(
          '❌ انتهت صلاحية النتائج'
        );
      }

      return downloadOne(
        sock,
        message,
        cache.items[index]
      );
    }

    // Download all results
    if (text.startsWith('all_')) {
      const cache = getValidCache(cacheKey);

      if (!cache || !cache.items.length) {
        await message.react?.('❌');

        return message.reply(
          '❌ انتهت صلاحية النتائج'
        );
      }

      return downloadMany(
        sock,
        message,
        cache.items,
        cache.title || 'Spotify',
        cache.type
      );
    }

    await message.react?.('🔍');

    try {
      const result = await fetchSpotify(text);
      const items = result.items;

      if (!items.length) {
        await message.react?.('❌');

        return message.reply(
          '❌ مفيش نتايج'
        );
      }

      // Single track
      if (
        result.type === 'track' &&
        items.length === 1
      ) {
        CACHE.set(cacheKey, {
          items,
          type: 'track',
          time: Date.now()
        });

        return downloadOne(
          sock,
          message,
          items[0]
        );
      }

      // Album or playlist
      if (
        result.type === 'album' ||
        result.type === 'playlist'
      ) {
        const title =
          result.type === 'album'
            ? 'الإختيار'
            : 'قائمة التشغيل';

        CACHE.set(cacheKey, {
          items,
          type: result.type,
          title: text.slice(0, 50),
          time: Date.now()
        });

        const cover = await getCover(
          items[0]?.thumbnail
        );

        const rows = [
          {
            title: `📦 تحميل الكل (${items.length})`,
            description: 'ZIP بكل صوتيات',
            id: '.سبوتيفاي all_'
          },

          ...items.slice(0, 20).map(
            (song, index) => ({
              title: `${index + 1}. ${song.title}`,

              description:
                `🚹 ${song.artist}` +
                (
                  song.duration
                    ? ` | ⏱️ ${formatDuration(song.duration)}`
                    : ''
                ),

              id: `.سبوتيفاي dl_${index}`
            })
          )
        ];

        await sendInteractive(
          sock,
          message.chatId,
          {
            text:
              `📦 *${title}*\n` +
              `📊 ${items.length} صوتيات`,

            footer:
              '𓂃 ࣪˖ ִֶָ⚜️ 𝑺𝑻𝑬𝑨𝑴 𝑩𝑶𝑻 ♖ ִֶָ ˖ ࣪',

            buttons: [
              listButton(
                '🎵 اختر صوت',
                [
                  {
                    title: 'الخيارات',
                    rows
                  }
                ]
              )
            ],

            quoted: message.raw,
            image: cover
          }
        );

        await message.react?.('✅');
        return;
      }

      // Search results
      const shown = items.slice(0, 10);

      CACHE.set(cacheKey, {
        items: shown,
        type: 'search',
        title: text.slice(0, 50),
        time: Date.now()
      });

      const cover = await getCover(
        shown[0]?.thumbnail
      );

      const rows = shown.map(
        (song, index) => ({
          title: `${index + 1}. ${song.title}`,

          description:
            `🚹 ${song.artist}` +
            (
              song.album
                ? ` | 📀 ${song.album}`
                : ''
            ) +
            (
              song.duration
                ? ` | ⏱️ ${formatDuration(song.duration)}`
                : ''
            ),

          id: `.سبوتيفاي dl_${index}`
        })
      );

      await sendInteractive(
        sock,
        message.chatId,
        {
          text:
            `🎵 *نتائج البحث: ${text.slice(0, 50)}*\n` +
            `📊 ${shown.length} صوتيات`,

          footer:
            '𓂃 ࣪˖ ִֶָ⚜️ 𝑺𝑻𝑬𝑨𝑴 𝑩𝑶𝑻 ♖ ִֶָ ˖ ࣪',

          buttons: [
            listButton(
              '🎵 اختر صوت',
              [
                {
                  title: 'النتائج',
                  rows
                }
              ]
            )
          ],

          quoted: message.raw,
          image: cover
        }
      );

      await message.react?.('✅');

    } catch (error) {
      console.error(
        '[Spotify Search]',
        error?.message || error
      );

      await message.react?.('❌');

      await message.reply(
        `❌ ${error?.message || error}`
      );
    }

    return true;
  }
};
