import React from "react";
import { ExternalLink } from "lucide-react";

const ProjectCard = ({ pr }) => {
  return (
    <div className="rounded-2xl border p-4 shadow hover:shadow-lg transition bg-yellow-400 text-rose-600">
      <div className="flex items-center gap-2 mb-2 text-lg font-semibold">
        {pr.icon}
        {pr.name}
      </div>
      <p className="text-sm text-slate-700 mb-3">{pr.desc}</p>
      <div className="flex flex-wrap gap-2 mb-3">
        {pr.tags.map((t, i) => (
          <span key={i} className="px-3 py-1 text-xs bg-slate-200 rounded-2xl">
            {t}
          </span>
        ))}
      </div>
      <div className="flex gap-3">
        {pr.links?.map((l, i) => (
          <a
            key={i}
            href={l.href}
            target="_blank"
            rel="noreferrer"
            className="text-blue-600 flex items-center gap-1 text-sm hover:underline"
          >
            <ExternalLink className="w-4 h-4" /> {l.label}
          </a>
        ))}
      </div>
    </div>
  );
};

export default ProjectCard;
