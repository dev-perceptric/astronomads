import { it } from 'vitest';
import { renderToStaticMarkup } from 'react-dom/server';
import ChildDoc from '@/app/(site)/reports/_doc/ChildDoc';
import { SAMPLE_CHILD, SAMPLE_FROM } from './catalog';
it('render', () => {
  const bad = /[—–]|\bquietly\b|\bstrain(s|ed|ing)?\b|\bnot\b|n['’]t\b|\bcannot\b|at its best/i;
  for (const p of [SAMPLE_CHILD, { ...SAMPLE_CHILD, time: null }, { ...SAMPLE_CHILD, date: '2020-02-03', time: null }]) {
    const t0 = Date.now();
    const html = renderToStaticMarkup(<ChildDoc a={p} from={SAMPLE_FROM} full={true} />);
    const text = html.replace(/<style[\s\S]*?<\/style>/g, '').replace(/<[^>]+>/g, '\n').replace(/\n+/g, '\n');
    console.log('MS', Date.now() - t0, 'words', text.split(/\s+/).length, 'bad', text.match(bad));
    if (p.time) console.log(text.slice(text.indexOf("Chapter 1")));
  }
  const teaser = renderToStaticMarkup(<ChildDoc a={SAMPLE_CHILD} from={SAMPLE_FROM} full={false} />);
  console.log('teaser len', teaser.length);
});
