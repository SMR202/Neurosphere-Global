import Image from "next/image";
import Link from "next/link";
import { localHref, type Locale } from "@/lib/locale";
export function Brand({ locale = "en" }: { locale?: Locale }) {
  return (
    <Link
      href={localHref("/", locale)}
      className="brand"
      lang="en"
      dir="ltr"
      aria-label="NeuroZehn — Home"
    >
      <Image
        className="brand-mark"
        src="/brand/neurozehn-mark.webp"
        alt=""
        width={720}
        height={415}
        sizes="(max-width: 700px) 73px, 91px"
      />
      <span lang="en" dir="ltr">
        Neuro<span className="brand-accent">Zehn</span>
        <small>
          Institute for Brain Health
          <br />
          &amp; Neuroscience
        </small>
      </span>
    </Link>
  );
}
