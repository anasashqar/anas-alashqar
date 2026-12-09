import { MiniStar, TatreezStar } from './components/Motifs';

export function ComingSoon() {
  return (
    <main class="coming-page">
      <div class="coming-card">
        <div class="coming-star" aria-hidden="true">
          <TatreezStar size={44} />
        </div>
        <div class="coming-kicker">
          <MiniStar size={11} />
          <span>أنس الأشقر</span>
        </div>
        <h1>الموقع الشخصي قيد التحديث</h1>
        <p class="coming-ar">نعمل حالياً على تجهيز نسخة محدّثة من الموقع، وسنعود قريباً.</p>
        <p class="coming-en" dir="ltr" lang="en">Personal website is being updated — coming soon.</p>
        <a href="/support" class="btn-primary coming-cta">
          <span>الانتقال إلى حملة فريق نبراس</span>
          <span aria-hidden="true">←</span>
        </a>
      </div>
    </main>
  );
}
