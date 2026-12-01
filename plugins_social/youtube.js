// plugins_social/youtube.js

  /*
 * YouTube Video Downloader
 * Developer: Fix/Bmg
 * WhatsApp Channel :
 * [ https://whatsapp.com/channel/0029Vb82GRL0AgW61X3c3d0M ]
 * Telegram Channel :
 * [ https://t.me/bmg_Inc ]
 * GitHub :
 * [ https://github.com/fix-git ]
 */

import { execFile } from 'node:child_process';
import { promisify } from 'node:util';
import {
  mkdtemp,
  readdir,
  readFile,
  stat,
  rm
} from 'node:fs/promises';
import { tmpdir } from 'node:os';
import path from 'node:path';

import {
  sendInteractive,
  listButton
} from '../services/interactive.js';

const execFileAsync = promisify(execFile);

const MAX_SIZE = 64 * 1024 * 1024;
const CACHE_TTL = 10 * 60 * 1000;

const CACHE = new Map();

const UA =
  'Mozilla/5.0 (Windows NT 10.0; Win64; x64) ' +
  'AppleWebKit/537.36 Chrome/131.0.0.0 Safari/537.36';

const QUALITY_LABELS = {
  144: '144p - أقل حجم',
  240: '240p - حجم صغير',
  360: '360p - جودة متوسطة',
  480: '480p - جودة جيدة',
  720: '720p - HD',
  1080: '1080p - Full HD',
  1440: '1440p - 2K',
  2160: '2160p - 4K'
};

// ==================== Helpers ====================

function formatSize(bytes) {
  if (!bytes) return '—';

  return bytes < 1048576
    ? `${(bytes / 1024).toFixed(1)} KB`
    : `${(bytes / 1048576).toFixed(2)} MB`;
}

function formatDuration(seconds) {
  if (!seconds) return '—';

  const h = Math.floor(seconds / 3600);
  const m = Math.floor((seconds % 3600) / 60);
  const s = seconds % 60;

  return h
    ? `${h}:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`
    : `${m}:${String(s).padStart(2, '0')}`;
}

function isValidVideo(buffer) {
  return (
    Buffer.isBuffer(buffer) &&
    buffer.length > 10000 &&
    buffer.toString('ascii', 4, 8) === 'ftyp'
  );
}

function isYouTubeUrl(url) {
  try {
    const parsed = new URL(url);

    return (
      parsed.protocol === 'https:' &&
      (
        parsed.hostname === 'youtu.be' ||
        parsed.hostname === 'youtube.com' ||
        parsed.hostname.endsWith('.youtube.com') ||
        parsed.hostname === 'youtube-nocookie.com' ||
        parsed.hostname.endsWith('.youtube-nocookie.com')
      )
    );
  } catch {
    return false;
  }
}

function safeFileName(name) {
  return String(name || 'YouTube Video')
    .replace(/[\/\\:*?"<>|]/g, '_')
    .replace(/[\x00-\x1F]/g, '')
    .slice(0, 100);
}

// ==================== Cache ====================

function getCache(key) {
  const cache = CACHE.get(key);

  if (!cache) return null;

  if (Date.now() - cache.time > CACHE_TTL) {
    CACHE.delete(key);
    return null;
  }

  return cache;
}

// ==================== Video Information ====================

async function getVideoInfo(url) {
  console.log('[YOUTUBE] Getting video information...');

  const { stdout } = await execFileAsync(
    'yt-dlp',
    [
      '--no-warnings',
      '--no-playlist',
      '--skip-download',
      '--dump-single-json',
      '--user-agent', UA,
      url
    ],
    {
      encoding: 'utf8',
      maxBuffer: 10 * 1024 * 1024,
      timeout: 60000
    }
  );

  const info = JSON.parse(stdout);

  if (
    info._type === 'playlist' ||
    info.is_live
  ) {
    throw new Error('هذا النوع من الفيديوهات غير مدعوم');
  }

  return info;
}

// ==================== Available Qualities ====================

function getAvailableQualities(info) {
  const heights = new Set();

  for (const format of info.formats || []) {
    if (
      format.vcodec &&
      format.vcodec !== 'none' &&
      Number.isFinite(format.height)
    ) {
      heights.add(format.height);
    }
  }

  if (
    Number.isFinite(info.height) &&
    info.height > 0
  ) {
    heights.add(info.height);
  }

  return [...heights]
    .filter(height => height > 0 && height <= 2160)
    .sort((a, b) => a - b);
}

// ==================== Download Video ====================

async function downloadVideo(url, quality) {
  console.log('[YOUTUBE] Downloading at:', quality + 'p');

  const tempDir = await mkdtemp(
    path.join(tmpdir(), 'youtube-video-')
  );

  try {
    const output = path.join(
      tempDir,
      'video.%(ext)s'
    );

    const format =
      `bv*[height<=${quality}][ext=mp4]+ba[ext=m4a]/` +
      `b[height<=${quality}][ext=mp4]/` +
      `bv*[height<=${quality}]+ba/` +
      `b[height<=${quality}]`;

    await execFileAsync(
      'yt-dlp',
      [
        '--no-warnings',
        '--no-playlist',
        '--no-progress',
        '--no-part',
        '--retries', '2',
        '--socket-timeout', '20',
        '--max-filesize', '64M',
        '--format', format,
        '--merge-output-format', 'mp4',
        '--remux-video', 'mp4',
        '--output', output,
        '--user-agent', UA,
        url
      ],
      {
        encoding: 'utf8',
        maxBuffer: 3 * 1024 * 1024,
        timeout: 300000
      }
    );

    const files = await readdir(tempDir);

    const videoFile = files.find(
      file => file.endsWith('.mp4')
    );

    if (!videoFile) {
      throw new Error('لم يتم العثور على ملف MP4');
    }

    const filePath = path.join(tempDir, videoFile);
    const fileStats = await stat(filePath);

    if (fileStats.size > MAX_SIZE) {
      throw new Error('حجم الفيديو أكبر من 64 MB');
    }

    const buffer = await readFile(filePath);

    if (!isValidVideo(buffer)) {
      throw new Error('ملف الفيديو غير صالح');
    }

    console.log(
      '[YOUTUBE] Download completed:',
      formatSize(buffer.length)
    );

    return buffer;

  } finally {
    await rm(tempDir, {
      recursive: true,
      force: true
    }).catch(() => {});
  }
}

// ==================== Download Selected Quality ====================

async function downloadSelected(
  sock,
  message,
  cache,
  quality
) {
  await message.react?.('📥');

  const wait = await message.reply(
    `📹 *${cache.info.title}*\n\n` +
    `🎞️ الجودة: ${quality}p\n` +
    `⚙️ جاري تنزيل الفيديو...`
  );

  try {
    const buffer = await downloadVideo(
      cache.url,
      quality
    );

    try {
      await sock.sendMessage(
        message.chatId,
        { delete: wait.key }
      );
    } catch {}

    const fileName =
      safeFileName(cache.info.title) + '.mp4';

    await sock.sendMessage(
      message.chatId,
      {
        video: buffer,
        mimetype: 'video/mp4',
        fileName,
        caption:
          `📹 *${cache.info.title}*\n` +
          `🎞️ *الجودة:* ${quality}p\n` +
          `⏱️ *المدة:* ${formatDuration(cache.info.duration)}\n` +
          `📦 *الحجم:* ${formatSize(buffer.length)}\n\n` +
          `𓂃 ࣪˖ ִֶָ⚜️ 𝑺𝑻𝑬𝑨𝑴 𝑩𝑶𝑻 ♖ ִֶָ ˖ ࣪`
      },
      {
        quoted: message.raw
      }
    );

    await message.react?.('✅');

  } catch (error) {
    console.error(
      '[YOUTUBE DOWNLOAD]',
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

// ==================== Plugin ====================

export default {
  name: 'يوتيوب',

  aliases: [
    'youtube',
    'yt'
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

    // ==================== Help ====================

    if (!text) {
      return message.reply(
        `📹 *YouTube Downloader*\n\n` +
        `📌 *الاستخدام:*\n` +
        `• \`.يوتيوب <رابط الفيديو>\`\n\n` +
        `💡 اختر الجودة المناسبة قبل التنزيل.`
      );
    }

    // ==================== Quality Selection ====================

    if (text.startsWith('q_')) {
      const quality = Number.parseInt(
        text.slice(2),
        10
      );

      const cache = getCache(cacheKey);

      if (
        !cache ||
        !Number.isInteger(quality) ||
        !cache.qualities.includes(quality)
      ) {
        await message.react?.('❌');

        return message.reply(
          '❌ انتهت صلاحية الاختيارات، أرسل الرابط مجددًا.'
        );
      }

      return downloadSelected(
        sock,
        message,
        cache,
        quality
      );
    }

    // ==================== URL Validation ====================

    if (!isYouTubeUrl(text)) {
      await message.react?.('❌');

      return message.reply(
        '❌ أرسل رابط فيديو صحيح من YouTube.'
      );
    }

    await message.react?.('🔍');

    const wait = await message.reply(
      '📹 *YouTube Downloader*\n\n' +
      '🔍 جاري فحص الفيديو والجودات المتاحة...'
    );

    try {
      // Get information
      const info = await getVideoInfo(text);

      console.log('[YOUTUBE] Title:', info.title);
      console.log('[YOUTUBE] Duration:', info.duration);

      // Get qualities
      const qualities = getAvailableQualities(info);

      if (!qualities.length) {
        throw new Error('لم يتم العثور على جودات متاحة');
      }

      // Save cache
      CACHE.set(cacheKey, {
        url: text,
        info: {
          title: info.title || 'YouTube Video',
          duration: info.duration || 0
        },
        qualities,
        time: Date.now()
      });

      // Build quality buttons
      const rows = qualities.map(quality => ({
        title: `${QUALITY_LABELS[quality] || `${quality}p`}`,

        description:
          `تنزيل الفيديو بجودة ${quality}p`,

        id: `.يوتيوب q_${quality}`
      }));

      try {
        await sock.sendMessage(
          message.chatId,
          { delete: wait.key }
        );
      } catch {}

      // Send interactive menu
      await sendInteractive(
        sock,
        message.chatId,
        {
          text:
            `📹 *${info.title}*\n\n` +
            `⏱️ *المدة:* ${formatDuration(info.duration)}\n` +
            `🎞️ *الجودات المتاحة:* ${qualities.length}\n\n` +
            `اختر جودة الفيديو التي تريد تنزيلها:`,

          footer:
            '𓂃 ࣪˖ ִֶָ⚜️ 𝑺𝑻𝑬𝑨𝑴 𝑩𝑶𝑻 ♖ ִֶָ ˖ ࣪',

          buttons: [
            listButton(
              '🎞️ اختر الجودة',
              [
                {
                  title: 'جودات الفيديو',
                  rows
                }
              ]
            )
          ],

          quoted: message.raw
        }
      );

      await message.react?.('✅');

    } catch (error) {
      console.error(
        '[YOUTUBE SEARCH]',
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

    return true;
  }
};
