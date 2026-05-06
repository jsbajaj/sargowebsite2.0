import { motion } from 'framer-motion';
import { useInView } from '../hooks/useInView';
import { ShieldCheck, CheckCircle2, Award, Star, Leaf, HardHat } from 'lucide-react';

const certs = [
  {
    Icon: Award,
    title: 'IATF 16949:2016',
    subtitle: 'Automotive Quality Management System',
    desc: 'BSI-certified under the global automotive quality standard for the manufacture and supply of sheet metal & tubular components. Covers IMT Faridabad (Unit 3).',
    status: 'Certified',
    statusColor: '#2d6a4f',
    statusBg: '#d8f3dc',
    certNo: 'FS 9 1EV',
    issuedBy: 'BSI (British Standards Institution)',
    validUntil: 'January 2027',
    issued: 'April 2024',
  },
  {
    Icon: Leaf,
    title: 'ISO 14001:2015',
    subtitle: 'Environmental Management System',
    desc: 'Certified for conformance to international environmental management requirements. Covers manufacture and supply of tubular and sheet metal components at Palwal (Unit 2).',
    status: 'Certified',
    statusColor: '#2d6a4f',
    statusBg: '#d8f3dc',
    certNo: '24ME6SU58',
    issuedBy: 'Magnitude Management Services Pvt. Ltd.',
    validUntil: 'June 2027',
    issued: 'September 2024',
  },
  {
    Icon: HardHat,
    title: 'ISO 45001:2018',
    subtitle: 'Occupational Health & Safety Management System',
    desc: 'Certified for conformance to international OH&S management requirements. Covers manufacture and supply of tubular and sheet metal components at Palwal (Unit 2).',
    status: 'Certified',
    statusColor: '#2d6a4f',
    statusBg: '#d8f3dc',
    certNo: '24ME6OSH19',
    issuedBy: 'Magnitude Management Services Pvt. Ltd.',
    validUntil: 'June 2027',
    issued: 'September 2024',
  },
  {
    Icon: ShieldCheck,
    title: 'ISO 9001:2015',
    subtitle: 'Quality Management System',
    desc: 'Certified under the international standard for Quality Management Systems, ensuring consistent product quality, process efficiency, and a culture of continuous improvement across all three manufacturing units.',
    status: 'Certified',
    statusColor: '#2d6a4f',
    statusBg: '#d8f3dc',
    certNo: null,
    issuedBy: null,
    validUntil: null,
    issued: null,
  },
  {
    Icon: CheckCircle2,
    title: 'Maruti Tier-2 Approved',
    subtitle: 'OEM Supplier Approval',
    desc: 'Recognized as an approved Tier-2 supplier for Maruti Suzuki India — the nation\'s largest passenger vehicle manufacturer — validating our precision manufacturing capabilities at the highest level.',
    status: 'Approved',
    statusColor: '#2d6a4f',
    statusBg: '#d8f3dc',
    certNo: null,
    issuedBy: null,
    validUntil: null,
    issued: null,
  },
  {
    Icon: Star,
    title: 'MACE Activity Program',
    subtitle: 'Maruti System Certification',
    desc: 'Successfully completed Maruti\'s comprehensive MACE (Manufacturing, Assembly, Component, and Engineering) activity program, demonstrating our commitment to structured quality system implementation.',
    status: 'Completed',
    statusColor: '#1a2744',
    statusBg: '#e8edf5',
    certNo: null,
    issuedBy: null,
    validUntil: null,
    issued: null,
  },
];

export default function Certifications() {
  const [ref, inView] = useInView();

  return (
    <section id="certifications" ref={ref} style={{ padding: '110px 0', background: '#fafaf8' }}>
      <div style={{ maxWidth: 1280, margin: '0 auto', padding: '0 32px' }}>
        {/* Header */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 60, alignItems: 'end', marginBottom: 72 }} className="cert-header">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 16 }}>
              <div style={{ width: 40, height: 1, background: '#B8963E' }} />
              <span style={{ fontSize: '0.72rem', fontWeight: 600, letterSpacing: '3px', color: '#B8963E', textTransform: 'uppercase' }}>Quality Assurance</span>
            </div>
            <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: 'clamp(2rem,4vw,3rem)', fontWeight: 700, color: '#0f0e0c', letterSpacing: '-0.03em', lineHeight: 1.15 }}>
              Certifications &<br />
              <span style={{ background: 'linear-gradient(135deg,#B8963E,#CFA85A)', WebkitBackgroundClip:'text', WebkitTextFillColor:'transparent', backgroundClip:'text' }}>Industry Approvals</span>
            </h2>
          </motion.div>
          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
            style={{ fontSize: '1rem', color: '#6b6860', lineHeight: 1.85 }}
          >
            Our quality management systems, OEM approvals, and industry certifications are not just credentials — they are the result of an organization-wide commitment to precision, reliability, and customer trust at every level.
          </motion.p>
        </div>

        {/* Certs Grid */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 24 }} className="certs-grid">
          {certs.map((c, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              style={{
                background: '#fff',
                border: '1px solid #eeece9',
                borderRadius: 20,
                padding: '32px',
                transition: 'all 0.35s',
                cursor: 'default',
                display: 'flex',
                flexDirection: 'column',
              }}
              onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-6px)'; e.currentTarget.style.boxShadow = '0 24px 60px rgba(184,150,62,0.1)'; e.currentTarget.style.borderColor = 'rgba(184,150,62,0.3)'; }}
              onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = 'none'; e.currentTarget.style.borderColor = '#eeece9'; }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 24 }}>
                <div style={{ width: 56, height: 56, background: 'linear-gradient(135deg, #fdf7ec, #f5ead6)', borderRadius: 14, display: 'flex', alignItems: 'center', justifyContent: 'center', border: '1px solid rgba(184,150,62,0.2)', flexShrink: 0 }}>
                  <c.Icon size={26} color="#B8963E" />
                </div>
                <span style={{ padding: '5px 14px', background: c.statusBg, color: c.statusColor, fontSize: '0.72rem', fontWeight: 700, letterSpacing: '1px', textTransform: 'uppercase', borderRadius: 100 }}>
                  {c.status}
                </span>
              </div>
              <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: '1.2rem', fontWeight: 600, color: '#0f0e0c', marginBottom: 4, letterSpacing: '-0.01em' }}>{c.title}</h3>
              <div style={{ fontSize: '0.75rem', fontWeight: 600, color: '#B8963E', letterSpacing: '1px', textTransform: 'uppercase', marginBottom: 14 }}>{c.subtitle}</div>
              <p style={{ fontSize: '0.855rem', color: '#6b6860', lineHeight: 1.8, flex: 1 }}>{c.desc}</p>

            </motion.div>
          ))}
        </div>
      </div>
      <style>{`
        @media(max-width:1100px){.certs-grid{grid-template-columns:1fr 1fr!important}}
        @media(max-width:900px){.cert-header{grid-template-columns:1fr!important}}
        @media(max-width:640px){.certs-grid{grid-template-columns:1fr!important}}
      `}</style>
    </section>
  );
}
