const steps = [
  { number: 1, label: "Titular" },
  { number: 2, label: "Instalação" },
  { number: 3, label: "Confirmação" },
] as const

export function CheckoutProgress({ progress }: CheckoutprogresssProps) {
  const fillWidth =
    progress === 1 ? "w-1/3" :
      progress === 2 ? "w-2/3" :
        progress === 3 ? "w-full" : "w-0"

  return (
    <div className="relative mt-6 mb-[18px] sm:mt-9">
      <div className="pointer-events-none absolute inset-x-0 top-3 z-0 h-0.5 bg-[#AAAAAA] sm:top-[14.5px] sm:h-[3px] md:top-[16.5px]">
        <div className={`h-full bg-[#1F1D1D] duration-300 ${fillWidth}`} />
      </div>
      <ol className="relative z-10 grid grid-cols-3">
        {steps.map((item) => {
          const active = progress >= item.number
          return (
            <li key={item.number} className="flex min-w-0 flex-col items-center">
              <span
                className={`flex size-[26px] shrink-0 items-center justify-center rounded-full text-[13px] font-bold shadow sm:size-8 sm:text-sm md:size-9 md:text-base ${
                  active ? "bg-[#1F1D1D] text-white" : "bg-white text-[#444444]"
                }`}
              >
                {item.number}
              </span>
              <span
                className={`mt-1.5 w-full text-center text-[11px] leading-tight font-semibold tracking-tight whitespace-nowrap min-[360px]:text-xs sm:mt-2 sm:text-[13px] md:text-sm ${
                  active ? "text-[#1F1D1D]" : "text-[#9A9A9A]"
                }`}
              >
                {item.label}
              </span>
            </li>
          )
        })}
      </ol>
    </div>
  )
}

type CheckoutprogresssProps = {
  progress: number
}
