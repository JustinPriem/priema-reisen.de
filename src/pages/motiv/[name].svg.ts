import { readFileSync } from 'node:fs';
import { MOTIVE, motivSvg } from '../../lib/motive.mjs';

export const getStaticPaths = () => MOTIVE.map((name) => ({ params: { name } }));

const tierbild = (id: string) => `data:image/webp;base64,${readFileSync(`public/tiere/${id}.webp`).toString('base64')}`;

export const GET = ({ params }: { params: { name: string } }) =>
  new Response(motivSvg(params.name, tierbild), { headers: { 'Content-Type': 'image/svg+xml' } });
