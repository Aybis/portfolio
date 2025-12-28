import type { clientLogos } from '@/data';

interface ClientLogosProps {
  logos: typeof clientLogos;
}

/**
 * Client logo SVGs for marquee
 *
 * @component Server Component
 */
export function ClientLogos({ logos }: ClientLogosProps) {
  return (
    <>
      {logos.map((logo) => (
        <div
          key={logo.id}
          className="flex h-8 w-32 items-center justify-center opacity-50 grayscale transition-all hover:opacity-100 hover:grayscale-0"
        >
          <span className="font-[family-name:var(--font-space-grotesk)] text-sm font-medium text-[var(--color-gray-500)]">
            {logo.name}
          </span>
        </div>
      ))}
    </>
  );
}
