import rss from '@astrojs/rss';
import { getCollection } from 'astro:content';
import { SITE } from '../config';

export async function GET() {
    const allPosts = await getCollection('blog');
    const sortedPosts = allPosts.sort((a, b) => new Date(b.data.date).getTime() - new Date(a.data.date).getTime());

    return rss({
        // `<title>` field in output xml
        title: `${SITE.name} | Blog`,
        // `<description>` field in output xml
        description: SITE.description,
        // base URL for RSS <item> links
        site: SITE.url,
        // list of `<item>`s in output xml
        items: sortedPosts.map(item => ({
            title: item.data.title,
            description: item.data.description,
            link: `blog/${item.id}`,
            pubDate: new Date(item.data.date),
        })),
        // (optional) inject custom xml
        customData: `<language>en-us</language>`,
    });
}
