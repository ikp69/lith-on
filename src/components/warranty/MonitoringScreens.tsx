import Image from "next/image";

/**
 * Battery status and cooling panels from the monitoring software, at close to
 * their real size. Phones show the right half of the cooling panel (the
 * readings), so its text stays readable.
 */
export function MonitoringScreens() {
  return (
    <figure>
      <div className="grid gap-4 lg:grid-cols-[239fr_485fr]">
        <Image
          src="/images/software/battery-status.webp"
          alt="Battery status panel: charging and discharging allowed, alarm status clear, with insulation resistance readings"
          width={765}
          height={426}
          sizes="(max-width: 1024px) 100vw, 33vw"
          className="h-auto w-full rounded-control"
        />
        <Image
          src="/images/software/cooling.webp"
          alt="Cooling panel: coolant inlet 23 °C, outlet 26 °C, both at 0.5 bar, ambient 35 °C"
          width={1553}
          height={426}
          sizes="(max-width: 640px) 170vw, (max-width: 1024px) 100vw, 67vw"
          className="w-full rounded-control max-sm:aspect-[287/133] max-sm:object-cover max-sm:object-right sm:h-auto"
        />
      </div>
      <figcaption className="mt-3 text-small text-ink-3">Monitoring screen: battery status and cooling for one container.</figcaption>
    </figure>
  );
}
