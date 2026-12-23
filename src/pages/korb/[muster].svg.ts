import { SAMMLUNGEN } from '../../lib/bilder.mjs';
import { korbSvg } from '../../lib/korb.mjs';

export const getStaticPaths = () => SAMMLUNGEN.map((s) => ({ params: { muster: s.id } }));

export const GET = ({ params }: { params: { muster: string } }) =>
  new Response(korbSvg(params.muster), { headers: { 'Content-Type': 'image/svg+xml' } });
