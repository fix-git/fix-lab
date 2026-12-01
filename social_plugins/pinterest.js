// social_plugins/pinterest.js

/*
 * Pinterest Media Downloader
 * Developer: Fix/Bmg
 * WhatsApp Channel :
 * [ https://whatsapp.com/channel/0029Vb82GRL0AgW61X3c3d0M ]
 * Telegram Channel :
 * [ https://t.me/bmg_Inc ]
 * GitHub :
 * [ https://github.com/fix-git ]
 */

import fs from 'fs'
import path from 'path'
import os from 'os'
import axios from 'axios'
import { execSync } from 'child_process'

import {
    generateWAMessageFromContent,
    generateWAMessageContent,
    proto
} from '@whiskeysockets/baileys'

const TEMP_DIR = os.tmpdir()

const USER_AGENT =
    'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36'

const API_URL =
    'https://www.monte-dev.online/api/search/pinterest-video-search'

const sleep = ms => new Promise(resolve => setTimeout(resolve, ms))

// ================================================
// Pinterest Search API
// ================================================

async function searchPinterest(query, limit = 5) {
    try {
        const { data } = await axios.get(API_URL, {
            params: { q: query },
            timeout: 30000
        })

        if (!data?.success || !Array.isArray(data.results)) {
            throw new Error('فشل جلب نتائج البحث من API.')
        }

        return data.results.slice(0, limit).map(item => ({
            url: item.url,
            title: item.title || 'Pinterest Video',
            type: 'video'
        }))

    } catch (error) {
        console.error('[Pinterest Search]:', error.message)

        throw new Error(
            'حدث خطأ أثناء الاتصال بـ API الفيديوهات: ' +
            error.message
        )
    }
}

// ================================================
// Video Downloader
// ================================================

async function downloadPinterestVideo(url) {
    const filename =
        `pin_${Date.now()}_${Math.random().toString(36).slice(2)}.mp4`

    const output = path.join(TEMP_DIR, filename)

    const command = [
        'ffmpeg',
        '-y',
        '-user_agent', `"${USER_AGENT}"`,
        '-headers', '"Referer: https://www.pinterest.com/\\r\\n"',
        '-i', `"${url}"`,
        '-map', '0:v:0',
        '-map', '0:a:0?',
        '-vf', '"scale=720:-2:force_original_aspect_ratio=decrease,pad=ceil(iw/2)*2:ceil(ih/2)*2"',
        '-c:v', 'libx264',
        '-preset', 'fast',
        '-crf', '23',
        '-pix_fmt', 'yuv420p',
        '-profile:v', 'main',
        '-level', '4.0',
        '-c:a', 'aac',
        '-b:a', '128k',
        '-ar', '44100',
        '-ac', '2',
        '-r', '30',
        '-movflags', '+faststart',
        '-t', '60',
        `"${output}"`
    ].join(' ')

    try {
        execSync(command, {
            timeout: 300000,
            stdio: 'pipe'
        })

    } catch (error) {
        const details = (
            error.stderr ||
            error.stdout ||
            error.message
        ) + ''

        throw new Error(
            'فشل تحويل الفيديو بواسطة ffmpeg: ' +
            details.slice(-500)
        )
    }

    if (!fs.existsSync(output)) {
        throw new Error('ملف الفيديو لم ينشأ.')
    }

    const { size } = fs.statSync(output)

    if (!size) {
        try {
            fs.unlinkSync(output)
        } catch {}

        throw new Error('حجم الملف صفر.')
    }

    return output
}

// ================================================
// Pinterest Image Downloader
// ================================================

async function downloadPinterestImage(url) {
    const response = await axios.get(url, {
        responseType: 'arraybuffer',
        headers: {
            'User-Agent': USER_AGENT
        }
    })

    return Buffer.from(response.data)
}

async function extractPinterestImage(url) {
    const response = await axios.get(url, {
        headers: {
            'User-Agent': USER_AGENT
        }
    })

    const html = response.data

    const matches = html.match(
        /https:\/\/i\.pinimg\.com\/originals\/[a-f0-9]{2}\/[a-f0-9]{2}\/[a-f0-9]{2}\/[a-f0-9]+\.(jpg|jpeg|png|gif|webp)/gi
    )

    if (!matches?.length) {
        throw new Error('لا يوجد محتوى صالح في الرابط.')
    }

    return downloadPinterestImage(matches[0])
}

// ================================================
// Temporary Files
// ================================================

function removeTempFile(file) {
    try {
        if (fs.existsSync(file)) {
            fs.unlinkSync(file)
        }
    } catch {}
}

// ================================================
// WhatsApp Reaction
// ================================================

async function react(conn, message, emoji) {
    try {
        await conn.sendMessage(message.chat, {
            react: {
                text: emoji,
                key: message.key
            }
        })
    } catch {}
}

// ================================================
// Pinterest Video Carousel
// ================================================

async function createVideoCard(conn, video) {
    const file = await downloadPinterestVideo(video.url)

    await sleep(200)

    const { videoMessage } = await generateWAMessageContent(
        {
            video: {
                url: file
            },
            mimetype: 'video/mp4'
        },
        {
            upload: conn.waUploadToServer
        }
    )

    const title = video.title

    const card = {
        body: proto.Message.InteractiveMessage.Body.fromObject({
            text: `🎬 ${title}`
        }),

        footer: proto.Message.InteractiveMessage.Footer.fromObject({
            text: 'NEZUKO V2'
        }),

        header: proto.Message.InteractiveMessage.Header.fromObject({
            title: title.length > 50
                ? title.substring(0, 47) + '...'
                : title,

            hasMediaAttachment: true,
            videoMessage
        }),

        nativeFlowMessage:
            proto.Message.InteractiveMessage.NativeFlowMessage.fromObject({
                buttons: []
            })
    }

    return {
        card,
        file
    }
}

async function sendVideoCarousel(conn, message, query, videos) {
    const cards = []
    const tempFiles = []

    for (const video of videos) {
        try {
            const result = await createVideoCard(conn, video)

            cards.push(result.card)
            tempFiles.push(result.file)

        } catch (error) {
            console.error('[Pinterest Card]:', error.message)
        }
    }

    if (!cards.length) {
        tempFiles.forEach(removeTempFile)

        throw new Error('فشل تحميل الفيديوهات من الـ API.')
    }

    const carousel = generateWAMessageFromContent(
        message.chat,
        {
            viewOnceMessage: {
                message: {
                    messageContextInfo: {
                        deviceListMetadata: {},
                        deviceListMetadataVersion: 2
                    },

                    interactiveMessage:
                        proto.Message.InteractiveMessage.fromObject({
                            body:
                                proto.Message.InteractiveMessage.Body.create({
                                    text: `🎬 *Pinterest Search: ${query}*`
                                }),

                            footer:
                                proto.Message.InteractiveMessage.Footer.create({
                                    text: 'NEZUKO V2'
                                }),

                            header:
                                proto.Message.InteractiveMessage.Header.create({
                                    hasMediaAttachment: false
                                }),

                            carouselMessage:
                                proto.Message.InteractiveMessage.CarouselMessage.fromObject({
                                    cards
                                })
                        })
                }
            }
        },
        {
            quoted: message
        }
    )

    await conn.relayMessage(
        message.chat,
        carousel.message,
        {
            messageId: carousel.key.id
        }
    )

    setTimeout(() => {
        tempFiles.forEach(removeTempFile)
    }, 60000)
}

// ================================================
// Direct Pinterest URL Handler
// ================================================

async function handleDirectLink(conn, message, url) {
    if (url.includes('pinimg.com')) {
        const isVideo = /\.mp4|\.m3u8/.test(url)

        if (isVideo) {
            const file = await downloadPinterestVideo(url)

            try {
                await conn.sendMessage(
                    message.chat,
                    {
                        video: { url: file },
                        mimetype: 'video/mp4',
                        caption: '✅ Pinterest Video'
                    },
                    {
                        quoted: message
                    }
                )
            } finally {
                setTimeout(() => removeTempFile(file), 60000)
            }

        } else {
            const image = await downloadPinterestImage(url)

            await conn.sendMessage(
                message.chat,
                {
                    image,
                    caption: '✅ Pinterest Image'
                },
                {
                    quoted: message
                }
            )
        }

        return
    }

    const image = await extractPinterestImage(url)

    await conn.sendMessage(
        message.chat,
        {
            image,
            caption: '✅ Pinterest Image'
        },
        {
            quoted: message
        }
    )
}

// ================================================
// Main Handler
// ================================================

const handler = async (m, { conn, text, command }) => {
    const cmd = command.toLowerCase()

    if (!text) {
        return m.reply(
            '🎬 *.بنترست_فيديو <كلمة>* - للبحث عن فيديوهات\n' +
            '🔗 *.بنترست <رابط>* - لتحميل رابط مباشر'
        )
    }

    // Search videos
    if (
        cmd === 'بنترست_فيديو' ||
        cmd === 'بينترست_فيديو'
    ) {
        await react(conn, m, '⏳')

        try {
            const videos = await searchPinterest(text, 5)

            if (!videos.length) {
                await react(conn, m, '❌')

                return m.reply(
                    '❌ لم يتم العثور على فيديوهات في الـ API.'
                )
            }

            await sendVideoCarousel(
                conn,
                m,
                text,
                videos
            )

            await react(conn, m, '✅')

        } catch (error) {
            await react(conn, m, '❌')
            m.reply('❌ ' + error.message)
        }

        return
    }

    // Direct Pinterest download
    if (
        text.includes('pin.it') ||
        text.includes('pinterest.com/pin/') ||
        text.includes('pinimg.com')
    ) {
        await react(conn, m, '⏳')

        try {
            await handleDirectLink(
                conn,
                m,
                text.trim()
            )

            await react(conn, m, '✅')

        } catch (error) {
            await react(conn, m, '❌')
            m.reply('❌ ' + error.message)
        }

        return
    }
}

handler.help = ['بنترست_فيديو']
handler.tags = ['downloader']

handler.command =
    /^(بنترست|بينترست|بينتر|pinterest|بنترست_فيديو|بينترست_فيديو)$/i

export default handler
