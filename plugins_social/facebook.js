// plugins_social/facebook.js

  /*
 * Facebook Media Downloader
 * Developer: Fix/Bmg
 * WhatsApp Channel :
 * [ https://whatsapp.com/channel/0029Vb82GRL0AgW61X3c3d0M ]
 * Telegram Channel :
 * [ https://t.me/bmg_Inc ]
 * GitHub :
 * [ https://github.com/fix-git ]
 */

import { spawn } from 'child_process';
import {
    mkdtemp,
    readFile,
    readdir,
    rm
} from 'fs/promises';
import { tmpdir } from 'os';
import path from 'path';
import { theme } from '../core/theme.js';

const SETTINGS = {
    timeout: 180000,
    maxBuffer: 100 * 1024 * 1024,
    executable: 'yt-dlp'
};

function isFacebookUrl(value) {
    try {
        const url = new URL(value);
        const host = url.hostname.toLowerCase();

        return (
            ['http:', 'https:'].includes(url.protocol) &&
            (
                host === 'facebook.com' ||
                host.endsWith('.facebook.com') ||
                host === 'fb.watch' ||
                host.endsWith('.fb.watch')
            )
        );
    } catch {
        return false;
    }
}

function downloadMedia(url, directory) {
    return new Promise((resolve, reject) => {
        const output = path.join(directory, 'video.%(ext)s');

        const args = [
            '--no-playlist',
            '--no-warnings',
            '--newline',
            '-f', 'best[ext=mp4]/best',
            '--merge-output-format', 'mp4',
            '-o', output,
            '--print', 'after_move:filepath',
            url
        ];

        const process = spawn(SETTINGS.executable, args, {
            stdio: ['ignore', 'pipe', 'pipe']
        });

        let stdout = '';
        let stderr = '';
        let finished = false;

        const timer = setTimeout(() => {
            process.kill('SIGTERM');
            finish(new Error('انتهت مهلة تحميل الفيديو.'));
        }, SETTINGS.timeout);

        function finish(error, result) {
            if (finished) return;
            finished = true;
            clearTimeout(timer);

            if (error) reject(error);
            else resolve(result);
        }

        process.stdout.on('data', chunk => {
            stdout += chunk.toString();
        });

        process.stderr.on('data', chunk => {
            stderr += chunk.toString();
        });

        process.on('error', error => {
            finish(new Error(
                error.code === 'ENOENT'
                    ? 'yt-dlp غير مثبت على جهاز تشغيل البوت.'
                    : error.message
            ));
        });

        process.on('close', async code => {
            if (code !== 0) {
                return finish(
                    new Error(
                        stderr.trim().slice(-1200) ||
                        `فشل yt-dlp برمز ${code}`
                    )
                );
            }

            try {
                const files = await readdir(directory);
                const video = files.find(file =>
                    /^video\./.test(file) &&
                    !file.endsWith('.part')
                );

                if (!video) {
                    throw new Error('لم يتم العثور على ملف الفيديو.');
                }

                const filePath = path.join(directory, video);
                const buffer = await readFile(filePath);

                if (!buffer.length) {
                    throw new Error('ملف الفيديو فارغ.');
                }

                if (buffer.length > SETTINGS.maxBuffer) {
                    throw new Error('حجم الفيديو أكبر من الحد المسموح به.');
                }

                finish(null, {
                    buffer,
                    filePath,
                    extension: path.extname(video)
                });
            } catch (error) {
                finish(error);
            }
        });
    });
}

const handler = async (m, { args, conn, usedPrefix }) => {
    const url = args[0];

    if (!url) {
        return conn.reply(
            m.chat,
            theme.build([
                { type: 'title', text: 'Facebook Downloader' },
                { type: 'subtitle', text: 'أرسل رابط فيديو فيسبوك.' },
                { type: 'divider' },
                {
                    type: 'info',
                    label: 'مثال',
                    value: `${usedPrefix}fbdl https://www.facebook.com/share/r/...`
                }
            ]),
            m
        );
    }

    if (!isFacebookUrl(url)) {
        return conn.reply(
            m.chat,
            'رابط فيسبوك غير صالح.',
            m
        );
    }

    const directory = await mkdtemp(
        path.join(tmpdir(), 'facebook-media-')
    );

    await conn.sendMessage(m.chat, {
        react: { text: '⏳', key: m.key }
    });

    try {
        await conn.reply(
            m.chat,
            theme.build([
                { type: 'title', text: 'جاري تحميل الفيديو' },
                { type: 'subtitle', text: 'يتم استخراج الفيديو بأفضل جودة متاحة.' }
            ]),
            m
        );

        const result = await downloadMedia(url, directory);

        await conn.sendMessage(
            m.chat,
            {
                video: result.buffer,
                mimetype: 'video/mp4',
                caption: theme.build([
                    { type: 'title', text: 'تم تحميل الفيديو بنجاح' },
                    { type: 'subtitle', text: 'Facebook Video' },
                    { type: 'divider' },
                    {
                        type: 'info',
                        label: 'المصدر',
                        value: 'Facebook'
                    },
                    {
                        type: 'info',
                        label: 'الحجم',
                        value: `${(result.buffer.length / 1024 / 1024).toFixed(2)} MB`
                    }
                ])
            },
            { quoted: m }
        );

        await conn.sendMessage(m.chat, {
            react: { text: '✅', key: m.key }
        });

    } catch (error) {
        console.error('[FACEBOOK-DOWNLOADER]', error);

        await conn.sendMessage(m.chat, {
            react: { text: '❌', key: m.key }
        });

        await conn.reply(
            m.chat,
            theme.build([
                { type: 'title', text: 'فشل تحميل الفيديو' },
                { type: 'warning', text: error.message }
            ]),
            m
        );

    } finally {
        await rm(directory, {
            recursive: true,
            force: true
        }).catch(() => {});
    }
};

handler.help = ['fbdl', 'fbvideo'];
handler.tags = ['downloader'];
handler.command = /^(fbdl|fbvideo|فيديوفيس)$/i;

export default handler;
