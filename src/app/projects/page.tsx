'use client';

import { useRouter } from 'next/navigation';
import { mockProject } from '@/data/mockData';
import { FileText, ArrowRight } from 'lucide-react';

export default function ProjectsPage() {
  const router = useRouter();
  const projects = [mockProject];

  return (
    <div className="mx-auto max-w-3xl px-6 py-12">
      <h1 className="mb-8 text-2xl font-bold text-gray-800">專案列表</h1>
      <div className="space-y-3">
        {projects.map((project) => (
          <button
            key={project.id}
            onClick={() => router.push(`/projects/${project.id}`)}
            className="flex w-full items-center justify-between rounded-lg border border-gray-200 bg-white px-6 py-4 text-left transition-shadow hover:shadow-md"
          >
            <div className="flex items-center gap-4">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-100 text-blue-600">
                <FileText size={20} />
              </div>
              <div>
                <h2 className="font-semibold text-gray-800">{project.projectName}</h2>
                <p className="text-sm text-gray-500">
                  {project.clientName} · {project.areaPing}坪 · {project.houseCondition} · {project.style}
                </p>
              </div>
            </div>
            <ArrowRight size={18} className="text-gray-400" />
          </button>
        ))}
      </div>
    </div>
  );
}
