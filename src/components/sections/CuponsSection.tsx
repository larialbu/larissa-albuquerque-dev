import { useState } from 'react';
import type { TranslationSet } from '../../translations';
import type { UI, Lang } from '../../ui';
import { Icon } from '../atoms/Icons';

interface CuponsSectionProps {
  t: TranslationSet;
  u: UI;
  lang: Lang;
  idPrefix?: string;
}

interface CouponItem {
  id: string;
  name: string;
  title: string;
  desc: string;
  coupon?: string;
  btn: string;
  link: string;
}

export function CuponsSection({ t, u, lang, idPrefix = '' }: CuponsSectionProps) {
  const [copiedCoupon, setCopiedCoupon] = useState<string | null>(null);
  const isPt = lang === 'pt';

  const coupons: CouponItem[] = [
    {
      id: 'hostgator',
      name: 'HostGator',
      title: t.proj_partners_hostgator_title,
      desc: t.proj_partners_hostgator_desc,
      coupon: 'LARIDEV',
      btn: t.proj_partners_hostgator_btn,
      link: 'https://www.hostgator.com.br/allpass',
    },
    {
      id: 'alura',
      name: 'Alura',
      title: isPt ? 'Assinatura Alura com Desconto' : 'Alura Subscription Discount',
      desc: isPt
        ? 'Desconto exclusivo para a maior plataforma tech do Brasil.'
        : 'Exclusive discount for the top tech platform in Brazil.',
      coupon: 'star_lari',
      btn: t.proj_partners_alura_btn,
      link: 'https://www.alura.com.br/indique-e-ganhe/larissaamca',
    },
    {
      id: 'useti',
      name: 'Use_T.I',
      title: t.proj_partners_usetii_title,
      desc: t.proj_partners_usetii_desc,
      coupon: 'laridev',
      btn: t.proj_partners_usetii_btn,
      link: 'https://www.useti.shop/useti',
    },
    {
      id: 'cdc',
      name: 'Casa do Código',
      title: t.proj_partners_cdc_title,
      desc: t.proj_partners_cdc_desc,
      coupon: 'AF-b5d2572e',
      btn: t.proj_partners_cdc_btn,
      link: 'https://www.casadocodigo.com.br/?cupom=AF-b5d2572e',
    },
    {
      id: 'fiap',
      name: 'FIAP',
      title: t.proj_partners_fiap_title,
      desc: t.proj_partners_fiap_desc,
      btn: t.proj_partners_fiap_btn,
      link: 'https://www.instagram.com/lari.devcode',
    },
  ];

  const copyCoupon = (code: string) => {
    navigator.clipboard.writeText(code);
    setCopiedCoupon(code);
    setTimeout(() => setCopiedCoupon(null), 1800);
  };

  return (
    <div className="coupons-clean-grid">
      {coupons.map((p) => (
        <article key={p.id} className="coupon-clean-card reveal in">
          <div className="partner-mini-head">
            <span className="partner-name">{p.name}</span>
            {p.coupon && (
              <button
                type="button"
                className="coupon"
                onClick={() => copyCoupon(p.coupon!)}
                id={`${idPrefix}coupon-${p.id}`}
                title={u.copy}
              >
                {copiedCoupon === p.coupon ? u.copied : p.coupon} {Icon.copy}
              </button>
            )}
          </div>
          <h3 className="coupon-clean-title">{p.title}</h3>
          <p className="coupon-clean-desc">{p.desc}</p>
          <div style={{ marginTop: 'auto', paddingTop: 6 }}>
            <a
              className="btn btn-yudi-secondary"
              style={{ padding: '8px 16px', fontSize: '0.84rem' }}
              href={p.link}
              target="_blank"
              rel="noreferrer"
              id={`${idPrefix}partner-${p.id}`}
            >
              {p.btn} {Icon.arrow}
            </a>
          </div>
        </article>
      ))}
    </div>
  );
}

