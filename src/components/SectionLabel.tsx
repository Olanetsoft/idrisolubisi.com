import type { ReactNode } from "react";

/**
 * Plain title-case section heading with a copyable deep-link anchor on hover.
 */
export function SectionLabel({ id, children }: { id: string; children: ReactNode }) {
  return (
    <h2 className="label" id={`${id}-title`}>
      <a className="label-link" href={`#${id}`}>
        {children}
        <span className="label-hash" aria-hidden="true">
          #
        </span>
      </a>
    </h2>
  );
}
