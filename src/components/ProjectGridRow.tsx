import React from 'react';

interface ProjectGridRowProps {
  title: string;
  index?: string;
  imageSrc?: string;
  imageAlt?: string;
  showThumbnail?: boolean;
  showTopRule?: boolean;
  onClick: () => void;
  disabled?: boolean;
  note?: string;
  toneOnHover?: boolean;
}

export const ProjectGridRow: React.FC<ProjectGridRowProps> = ({
  title,
  index,
  imageSrc,
  imageAlt = '',
  showThumbnail = false,
  showTopRule = false,
  onClick,
  disabled = false,
  note,
  toneOnHover = false,
}) => {
  const hasThumbnail = Boolean(imageSrc) || showThumbnail;
  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (disabled) return;
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      onClick();
    }
  };

  return (
    <div
      role="button"
      tabIndex={disabled ? -1 : 0}
      aria-disabled={disabled}
      onClick={() => {
        if (!disabled) onClick();
      }}
      onKeyDown={handleKeyDown}
      title={disabled ? undefined : `Ver ${title}`}
      className={`group w-full text-left transition-colors duration-150 hover:bg-lavender focus-visible:outline-none focus-visible:bg-lavender ${
        disabled ? 'cursor-default' : 'cursor-pointer'
      }`}
    >
      <div
        style={{ paddingInline: 'var(--content-inset)' }}
      >
        {showTopRule ? <div className="project-grid-row-rule-top" aria-hidden="true" /> : null}
        <div className="flex min-w-0 items-center justify-between gap-4 min-h-[5.5rem] md:min-h-[6.5rem] md:gap-6 pt-5 pb-5 md:pb-6">
          <h3 className="min-w-0 flex-1 tracking-tight leading-none m-0 font-sans">
            <span className="text-[clamp(1.375rem,2.85vw,2rem)] font-bold">{title}</span>
            {index ? (
              <span
                className="relative top-[0.15em] align-top font-sans font-semibold tabular-nums text-ink leading-none"
                style={{
                  fontSize: 'clamp(0.65rem, 1.1vw, 0.875rem)',
                  marginLeft: '0.65em',
                }}
                aria-hidden="true"
              >
                {index}
              </span>
            ) : null}
            <svg
              viewBox="0 0 24 24"
              width="22"
              height="22"
              fill="none"
              aria-hidden="true"
              className="inline-block shrink-0 text-ink ml-[0.4rem] align-baseline translate-y-[5.5px]"
            >
              <path
                d="M6 18L18 6M10 6H18V14"
                stroke="currentColor"
                strokeWidth="1.5"
              />
            </svg>
            {note ? (
              <span className="font-mono font-normal text-[clamp(0.75rem,1vw,0.875rem)] text-ink-muted ml-4">
                {note}
              </span>
            ) : null}
            {index ? <span className="sr-only"> — proyecto {index}</span> : null}
          </h3>

          {hasThumbnail ? (
            <div className="shrink-0 w-[7.5rem] h-[5rem] md:w-[8.5rem] md:h-[5.5rem] overflow-hidden bg-ink/[0.06]">
              {imageSrc ? (
                <img
                  src={imageSrc}
                  alt={imageAlt}
                  className={
                    toneOnHover
                      ? 'block w-full h-auto grayscale transition-[filter] duration-150 group-hover:grayscale-0 group-focus-visible:grayscale-0'
                      : 'w-full h-full object-cover object-top'
                  }
                  loading="lazy"
                />
              ) : (
                <span className="flex h-full items-center justify-center px-2 text-center font-mono text-[0.7rem] font-medium leading-tight text-ink-muted">
                  En construcción
                </span>
              )}
            </div>
          ) : null}
        </div>

        <div className="project-grid-row-rule" aria-hidden="true" />
      </div>
    </div>
  );
};
