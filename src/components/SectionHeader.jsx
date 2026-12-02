import React from 'react';

const SectionHeader = ({ index, label, title, description }) => (
  <div className="mb-12 max-w-2xl">
    <div className="flex items-center gap-2.5 mb-2.5">
      {index && (
        <span className="font-mono text-xs font-semibold text-primary tracking-wider">
          {index}
        </span>
      )}
      {index && <span className="h-px w-5 bg-border" aria-hidden="true" />}
      <p className="font-mono text-xs font-semibold tracking-widest text-muted-foreground uppercase">
        {label}
      </p>
    </div>
    <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-foreground">
      {title}
    </h2>
    {description && (
      <p className="mt-2.5 text-sm sm:text-base text-muted-foreground leading-relaxed">
        {description}
      </p>
    )}
  </div>
);

export default SectionHeader;

