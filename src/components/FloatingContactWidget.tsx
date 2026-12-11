import { m, useReducedMotion } from 'framer-motion';
import { Mail, Phone } from 'lucide-react';

function WhatsAppIcon({ className = 'w-5 h-5' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M16.004 2.667C8.64 2.667 2.667 8.64 2.667 16c0 2.352.615 4.648 1.784 6.672L2.667 29.333l6.835-1.792A13.27 13.27 0 0 0 16.004 29.333C23.368 29.333 29.333 23.36 29.333 16S23.368 2.667 16.004 2.667Zm7.81 18.857c-.331.933-1.923 1.787-2.669 1.896-.691.101-1.563.144-2.523-.163-.581-.187-1.328-.435-2.288-.851-4.027-1.739-6.656-5.787-6.859-6.056-.2-.269-1.637-2.179-1.637-4.157s1.037-2.952 1.405-3.355c.368-.403.803-.504 1.072-.504.269 0 .536.003.771.013.248.011.581-.093.909.693.336.805 1.141 2.784 1.243 2.987.101.203.168.44.035.709-.133.269-.2.437-.4.672-.2.235-.421.525-.603.704-.2.2-.408.416-.176.816.235.4 1.043 1.72 2.24 2.787 1.539 1.373 2.835 1.797 3.237 1.997.403.2.637.168.872-.101.235-.269 1.005-1.173 1.275-1.576.269-.403.536-.336.904-.203.368.133 2.347 1.107 2.749 1.309.403.2.669.301.768.469.101.168.101.973-.229 1.907Z" />
    </svg>
  );
}

const CONTACT_ACTIONS = [
  {
    id: 'call',
    label: 'Call Now',
    ariaLabel: 'Call Now at 8856084808',
    href: 'tel:+918856084808',
    external: false,
    bgClass: 'bg-[#233E70] hover:bg-[#172A4E] text-white ring-[#233E70]/25',
    badgeBg: 'bg-[#233E70] text-white',
    pulse: false,
    icon: Phone,
  },
  {
    id: 'whatsapp',
    label: 'WhatsApp',
    ariaLabel: 'Chat on WhatsApp with 8856084808',
    href: 'https://wa.me/918856084808',
    external: true,
    bgClass: 'bg-[#25D366] hover:bg-[#1EB956] text-white ring-[#25D366]/35',
    badgeBg: 'bg-[#16A34A] text-white',
    pulse: true,
    icon: WhatsAppIcon,
  },
  {
    id: 'email',
    label: 'Email',
    ariaLabel: 'Send Email to adarshseva411@gmail.com',
    href: 'mailto:adarshseva411@gmail.com',
    external: false,
    bgClass: 'bg-[#F15A0A] hover:bg-[#D94E06] text-white ring-[#F15A0A]/25',
    badgeBg: 'bg-[#F15A0A] text-white',
    pulse: false,
    icon: Mail,
  },
] as const;

export function FloatingContactWidget() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <m.aside
      aria-label="Quick contact options"
      initial={prefersReducedMotion ? false : { opacity: 0, x: 20 }}
      animate={prefersReducedMotion ? undefined : { opacity: 1, x: 0 }}
      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      className="fixed right-3 bottom-4 md:right-4 md:top-1/2 md:bottom-auto md:-translate-y-1/2 z-30 flex flex-col gap-2.5"
    >
      {CONTACT_ACTIONS.map((action) => {
        const Icon = action.icon;
        return (
          <div key={action.id} className="group relative flex items-center">
            {action.pulse && !prefersReducedMotion && (
              <span
                aria-hidden="true"
                className="absolute inset-0 rounded-full bg-[#25D366]/45 animate-ping pointer-events-none"
                style={{ animationDuration: '2.4s' }}
              />
            )}
            <a
              href={action.href}
              target={action.external ? '_blank' : undefined}
              rel={action.external ? 'noopener noreferrer' : undefined}
              aria-label={action.ariaLabel}
              className={`relative z-10 w-11 h-11 sm:w-12 sm:h-12 rounded-full flex items-center justify-center shadow-lg ring-4 transition-all duration-200 hover:scale-105 focus-visible:scale-105 ${action.bgClass}`}
            >
              <Icon className="w-5 h-5" aria-hidden="true" />
            </a>

            {/* Smooth hover / focus label on the left of the right-docked icon */}
            <span
              className={`pointer-events-none absolute right-full mr-3 px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap shadow-md opacity-0 translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 group-focus-within:opacity-100 group-focus-within:translate-x-0 transition-all duration-200 ${action.badgeBg}`}
            >
              {action.label}
            </span>
          </div>
        );
      })}
    </m.aside>
  );
}
