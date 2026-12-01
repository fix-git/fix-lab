// plugins_social/instagram.js

  /*
 * Instagram Media Downloader
 * Developer: Fix/Bmg
 * WhatsApp Channel :
 * [ https://whatsapp.com/channel/0029Vb82GRL0AgW61X3c3d0M ]
 * Telegram Channel :
 * [ https://t.me/bmg_Inc ]
 * GitHub :
 * [ https://github.com/fix-git ]
 */

import fs from 'node:fs/promises';
import path from 'node:path';
import os from 'node:os';
import vm from 'node:vm';
import { webcrypto } from 'node:crypto';
import { spawn } from 'node:child_process';
import { theme } from '../core/theme.js';

const UA = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/131.0.0.0 Safari/537.36';
const SAVEFROM_PAGE = 'https://savefromins.com/ar';
let sdkPromise = null;

function run(program, args) {
  return new Promise((resolve, reject) => {
    const child = spawn(program, args, { stdio: 'ignore' });
    child.on('error', reject);
    child.on('close', code => code === 0
      ? resolve()
      : reject(new Error(`${program} exited with code ${code}`)));
  });
}

function absoluteUrl(value, base = 'https://api.savefromins.com/') {
  if (/^https?:\/\//i.test(value)) return value;
  if (value.startsWith('//')) return `https:${value}`;
  if (value.startsWith('api.savefromins.com/')) return `https://${value}`;
  return new URL(value, base).href;
}

function findLink(value, seen = new Set()) {
  if (!value) return null;

  if (typeof value === 'string') {
    const string = value.trim();

    if (/^https?:\/\//i.test(string) || /^\/?api\.savefromins\.com\//i.test(string)) {
      return string;
    }

    if (string.startsWith('{')) {
      try {
        return findLink(JSON.parse(string), seen);
      } catch {}
    }

    return null;
  }

  if (typeof value !== 'object' || seen.has(value)) return null;

  seen.add(value);

  if (typeof value.download_link === 'string' && value.download_link) {
    return value.download_link;
  }

  for (const item of Object.values(value)) {
    const found = findLink(item, seen);
    if (found) return found;
  }

  return null;
}

function isImageBuffer(buffer) {
  return (
    (buffer[0] === 0xff && buffer[1] === 0xd8) ||
    buffer.subarray(0, 8).equals(
      Buffer.from([137, 80, 78, 71, 13, 10, 26, 10])
    ) ||
    (
      buffer.subarray(0, 4).toString() === 'RIFF' &&
      buffer.subarray(8, 12).toString() === 'WEBP'
    ) ||
    buffer.subarray(0, 3).toString() === 'GIF'
  );
}

function isVideoBuffer(buffer) {
  return buffer.subarray(4, 8).toString() === 'ftyp';
}

function isAudioBuffer(buffer) {
  return (
    buffer.subarray(0, 3).toString() === 'ID3' ||
    (buffer[0] === 0xff && (buffer[1] & 0xe0) === 0xe0)
  );
}

async function curlDownload(url, file) {
  await fs.rm(file, { force: true });

  await run('curl', [
    '--location',
    '--http1.1',
    '--ipv4',
    '--tlsv1.2',
    '--no-keepalive',
    '--fail',
    '--retry', '5',
    '--retry-delay', '2',
    '--retry-all-errors',
    '--retry-max-time', '180',
    '--connect-timeout', '30',
    '--max-time', '300',
    '--remove-on-error',
    '--user-agent', UA,
    '--referer', 'https://www.instagram.com/',
    '--output', file,
    '--silent',
    '--show-error',
    url
  ]);

  const stat = await fs.stat(file);

  if (!stat.size) {
    throw new Error('Downloaded file is empty');
  }

  return stat.size;
}

async function initializeSDK() {
  if (sdkPromise) return sdkPromise;

  sdkPromise = (async () => {
    const page = await fetch(SAVEFROM_PAGE, {
      headers: { 'user-agent': UA }
    });

    if (!page.ok) {
      throw new Error(`SaveFromIns HTTP ${page.status}`);
    }

    const html = await page.text();

    const meta = [...html.matchAll(/<meta\b[^>]*>/gi)]
      .map(match => match[0])
      .find(match => /name=["']downloader-sdk-auth["']/i.test(match));

    const auth = meta?.match(/content=["']([^"']+)["']/i)?.[1];

    if (!auth) {
      throw new Error('SaveFromIns authentication not found');
    }

    const sdkSrc = html.match(
      /https:\/\/web-res\.savefromins\.com\/[^"'<> ]*\/sdk\/js\/sdk\/[^"'<> ]+\.js/i
    )?.[0]?.replace(/&amp;/g, '&');

    if (!sdkSrc) {
      throw new Error('SaveFromIns SDK script not found');
    }

    const sdkResponse = await fetch(absoluteUrl(sdkSrc), {
      headers: {
        'user-agent': UA,
        referer: SAVEFROM_PAGE
      }
    });

    if (!sdkResponse.ok) {
      throw new Error(`SDK HTTP ${sdkResponse.status}`);
    }

    const sdkCode = await sdkResponse.text();

    const storage = {
      getItem() {
        return null;
      },
      setItem() {},
      removeItem() {},
      clear() {}
    };

    const element = () => ({
      style: {},
      dataset: {},
      children: [],
      setAttribute() {},
      getAttribute() {
        return null;
      },
      appendChild() {},
      removeChild() {},
      addEventListener() {},
      removeEventListener() {},
      remove() {},
      click() {}
    });

    const document = {
      cookie: '',

      querySelector(selector) {
        if (selector?.includes('downloader-sdk-auth')) {
          return {
            content: auth,
            getAttribute(name) {
              return name === 'content' ? auth : null;
            }
          };
        }

        return null;
      },

      querySelectorAll() {
        return [];
      },

      getElementById() {
        return null;
      },

      createElement: element,
      createElementNS: element,

      getElementsByTagName() {
        return [];
      },

      addEventListener() {},
      removeEventListener() {},

      documentElement: element(),
      head: element(),
      body: element()
    };

    const context = {
      console,
      URL,
      URLSearchParams,

      TextEncoder,
      TextDecoder,
      Uint8Array,
      ArrayBuffer,
      DataView,

      Blob,
      FormData,
      Headers,
      Request,
      Response,

      AbortController,
      AbortSignal,
      DOMException,

      crypto: webcrypto,
      document,

      navigator: {
        userAgent: UA,
        language: 'en-US',
        languages: ['en-US']
      },

      location: {
        href: SAVEFROM_PAGE,
        origin: 'https://savefromins.com',
        hostname: 'savefromins.com',
        pathname: '/ar',
        search: '',
        hash: ''
      },

      localStorage: storage,
      sessionStorage: storage,

      performance: globalThis.performance,

      queueMicrotask,
      structuredClone,

      setTimeout,
      clearTimeout,
      setInterval,
      clearInterval,

      atob,
      btoa,

      fetch: globalThis.fetch,

      addEventListener() {},
      removeEventListener() {},

      dispatchEvent() {
        return true;
      }
    };

    context.window = context;
    context.self = context;

    vm.runInNewContext(sdkCode, context, {
      timeout: 15000,
      filename: 'savefromins-sdk.js'
    });

    const registration = context.DownloaderSDKs?.[auth];

    if (!registration) {
      throw new Error('SaveFromIns SDK registration missing');
    }

    return registration.create({
      commParams: {
        domain: 'savefromins.com'
      }
    });
  })();

  try {
    return await sdkPromise;
  } catch (error) {
    sdkPromise = null;
    throw error;
  }
}

async function parseInstagram(api, url) {
  const result = await api.parseLink({
    origin: 'source',
    link: url
  });

  if (result?.status !== 1 || !result?.data) {
    throw new Error(
      result?.msg || 'Instagram link could not be parsed'
    );
  }

  return result.data;
}

async function taskLink(api, resource) {
  if (!resource?.resource_content) {
    throw new Error('Resource has no download information');
  }

  const created = await api.createDownload({
    request: resource.resource_content
  });

  const taskId = created?.data?.task_id || created?.task_id;

  if (created?.status !== 1 || !taskId) {
    throw new Error(
      created?.msg || 'Download task creation failed'
    );
  }

  const controller = new AbortController();

  const timeout = setTimeout(() => {
    controller.abort();
  }, 180000);

  const events = [];
  let result;

  try {
    result = await api.watchProgress(
      { task_id: taskId },

      event => {
        if (event) events.push(event);
      },

      { signal: controller.signal }
    );
  } finally {
    clearTimeout(timeout);
  }

  const link = findLink(result) || findLink(events);

  if (!link) {
    throw new Error('Download task returned no link');
  }

  return absoluteUrl(link);
}

async function downloadResource(api, resource, file) {
  let link = resource?.download_url;

  if (!link) {
    link = await taskLink(api, resource);
  }

  return curlDownload(absoluteUrl(link), file);
}

async function react(conn, message, emoji) {
  try {
    await conn.sendMessage(message.chat, {
      react: {
        text: emoji,
        key: message.key
      }
    });
  } catch {}
}

async function sendImage(conn, message, file, caption = '') {
  const buffer = await fs.readFile(file);

  if (!isImageBuffer(buffer)) {
    throw new Error('Invalid image file');
  }

  await conn.sendMessage(
    message.chat,
    {
      image: buffer,
      caption
    },
    {
      quoted: message
    }
  );
}

async function sendVideo(conn, message, file, caption = '') {
  const buffer = await fs.readFile(file);

  if (!isVideoBuffer(buffer)) {
    throw new Error('Invalid MP4 video file');
  }

  await conn.sendMessage(
    message.chat,
    {
      video: buffer,
      mimetype: 'video/mp4',
      caption
    },
    {
      quoted: message
    }
  );
}

async function sendAudio(conn, message, file) {
  const buffer = await fs.readFile(file);

  if (!isAudioBuffer(buffer)) {
    throw new Error('Invalid audio file');
  }

  await conn.sendMessage(
    message.chat,
    {
      audio: buffer,
      mimetype: 'audio/mpeg',
      ptt: false
    },
    {
      quoted: message
    }
  );
}

const handler = async (m, { conn, text }) => {
  const url = String(text || '').trim();

  if (!url) {
    return m.reply(theme.build([
      'Instagram Downloader',
      '',
      'أرسل رابط منشور أو Reel من Instagram.',
      '',
      'مثال:',
      '.انستا https://www.instagram.com/reel/XXXXXXXX/'
    ]));
  }

  if (!/^https?:\/\/(www\.)?instagram\.com\//i.test(url)) {
    return m.reply(
      'الرابط غير صالح. أرسل رابطًا من Instagram.'
    );
  }

  let workDir;
  let statusMessage;

  await react(conn, m, '⏳');

  try {
    statusMessage = await conn.sendMessage(
      m.chat,
      {
        text: theme.build([
          'Instagram Downloader',
          '',
          'جارٍ تحليل الرابط وتحميل الوسائط...'
        ])
      },
      {
        quoted: m
      }
    );

    workDir = await fs.mkdtemp(
      path.join(os.tmpdir(), 'instagram-')
    );

    const api = await initializeSDK();
    const data = await parseInstagram(api, url);

    const resources = Array.isArray(data.resources)
      ? data.resources
      : [];

    if (!resources.length) {
      throw new Error('لم يتم العثور على وسائط.');
    }

    const images = resources.filter(resource => {
      const type = String(resource.type || '').toLowerCase();

      const format = String(resource.format || '')
        .toLowerCase()
        .replace(/^\./, '');

      return (
        ['image', 'picture', 'photo'].includes(type) ||
        [
          'jpg',
          'jpeg',
          'png',
          'webp',
          'gif',
          'heic',
          'avif'
        ].includes(format)
      );
    });

    const videos = resources.filter(resource =>
      String(resource.type || '').toLowerCase() === 'video' &&
      (resource.download_url || resource.resource_content)
    );

    const audios = resources.filter(resource => {
      const type = String(resource.type || '').toLowerCase();
      const format = String(resource.format || '').toLowerCase();

      return (
        (type === 'audio' || format === 'mp3') &&
        (resource.download_url || resource.resource_content)
      );
    });

    let sent = 0;

    // Download images
    for (let i = 0; i < images.length; i++) {
      const file = path.join(
        workDir,
        `image-${i}.jpg`
      );

      try {
        await downloadResource(api, images[i], file);

        const stat = await fs.stat(file);

        if (stat.size < 500) continue;

        await sendImage(
          conn,
          m,
          file,
          i === 0 ? 'Instagram' : ''
        );

        sent++;
      } catch (error) {
        console.error(
          'Instagram image error:',
          error
        );
      }
    }

    // Download videos and audio
    for (let i = 0; i < videos.length; i++) {
      const videoFile = path.join(
        workDir,
        `video-${i}.mp4`
      );

      const audioFile = path.join(
        workDir,
        `audio-${i}.mp3`
      );

      const mergedFile = path.join(
        workDir,
        `merged-${i}.mp4`
      );

      try {
        await downloadResource(
          api,
          videos[i],
          videoFile
        );

        const videoBuffer = await fs.readFile(videoFile);

        if (
          videoBuffer.length < 10000 ||
          !isVideoBuffer(videoBuffer)
        ) {
          throw new Error('Invalid video file');
        }

        let finalVideo = videoFile;
        let audioDownloaded = false;

        const audioResource = audios[i] || audios[0];

        if (audioResource) {
          try {
            await downloadResource(
              api,
              audioResource,
              audioFile
            );

            const audioBuffer = await fs.readFile(audioFile);

            if (
              audioBuffer.length > 1000 &&
              isAudioBuffer(audioBuffer)
            ) {
              audioDownloaded = true;
            }
          } catch (error) {
            console.error(
              'Instagram audio download error:',
              error
            );
          }
        }

        if (audioDownloaded) {
          try {
            await run('ffmpeg', [
              '-y',
              '-i', videoFile,
              '-i', audioFile,
              '-map', '0:v:0',
              '-map', '1:a:0',
              '-c:v', 'copy',
              '-c:a', 'aac',
              '-b:a', '192k',
              '-shortest',
              '-movflags', '+faststart',
              mergedFile
            ]);

            const stat = await fs.stat(mergedFile);

            if (stat.size > 10000) {
              finalVideo = mergedFile;
            }
          } catch (error) {
            console.error(
              'Instagram merge error:',
              error
            );
          }
        }

        await sendVideo(
          conn,
          m,
          finalVideo,
          'Instagram'
        );

        sent++;

        if (
          audioDownloaded &&
          finalVideo === videoFile
        ) {
          await sendAudio(
            conn,
            m,
            audioFile
          );

          sent++;
        }
      } catch (error) {
        console.error(
          'Instagram video error:',
          error
        );
      }
    }

    // Audio-only resources
    if (!videos.length) {
      for (let i = 0; i < audios.length; i++) {
        const file = path.join(
          workDir,
          `audio-only-${i}.mp3`
        );

        try {
          await downloadResource(
            api,
            audios[i],
            file
          );

          await sendAudio(
            conn,
            m,
            file
          );

          sent++;
        } catch (error) {
          console.error(
            'Instagram audio error:',
            error
          );
        }
      }
    }

    if (!sent) {
      throw new Error(
        'تعذر تنزيل أي وسائط من هذا الرابط.'
      );
    }

    await react(conn, m, '✅');

  } catch (error) {
    console.error(
      'Instagram plugin error:',
      error
    );

    await react(conn, m, '❌');

    await m.reply(theme.build([
      'Instagram Downloader',
      '',
      'تعذر تحميل الوسائط من هذا الرابط.',
      '',
      `السبب: ${error?.message || 'Unknown error'}`
    ]));

  } finally {
    if (workDir) {
      await fs.rm(
        workDir,
        {
          recursive: true,
          force: true
        }
      ).catch(() => {});
    }

    if (statusMessage?.key) {
      await conn.sendMessage(
        m.chat,
        {
          delete: statusMessage.key
        }
      ).catch(() => {});
    }
  }
};

handler.help = ['انستا <رابط Instagram>'];
handler.tags = ['downloader'];
handler.command = /^(انستا)$/i;

export default handler;
