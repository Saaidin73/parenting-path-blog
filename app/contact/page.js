export const metadata = {
  title: 'Contact - Parenting Path',
  description: 'Hubungi Parenting Path untuk pertanyaan, cadangan, perkongsian pengalaman dan maklum balas.',
};

export default function Contact() {
  return (
    <article className="contact-page">
      <h1>Hubungi Kami</h1>
      <p>
        Kami di <strong>Parenting Path</strong> sentiasa mengalu-alukan pertanyaan, cadangan,
        perkongsian pengalaman dan maklum balas daripada anda.
      </p>
      <p>
        Bersama-sama kita membina keluarga yang lebih bahagia dan melahirkan generasi yang positif.
      </p>
      <p className="contact-email">
        <strong>Email:</strong>{' '}
        <a href="mailto:dinme73@gmail.com">dinme73@gmail.com</a>
      </p>
    </article>
  );
}