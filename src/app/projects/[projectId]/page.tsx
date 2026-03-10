'use client';

import { useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { useProjectStore } from '@/stores/useProjectStore';
import { useQuotationStore } from '@/stores/useQuotationStore';
import { ThreeColumnLayout } from '@/components/layout/ThreeColumnLayout';
import { LeftSidebar } from '@/components/sidebar/LeftSidebar';
import { QuotationEditor } from '@/components/editor/QuotationEditor';
import { RightPanel } from '@/components/panel/RightPanel';
import { ArrowLeft } from 'lucide-react';

export default function ProjectEditorPage() {
  const params = useParams();
  const router = useRouter();
  const projects = useProjectStore((s) => s.projects);
  const setCurrentProject = useProjectStore((s) => s.setCurrentProject);
  const currentProject = useProjectStore((s) => s.currentProject);
  const loadMockData = useQuotationStore((s) => s.loadMockData);

  useEffect(() => {
    const project = projects.find((p) => p.id === params.projectId);
    if (project) {
      setCurrentProject(project);
      loadMockData();
    }
  }, [params.projectId, projects, setCurrentProject, loadMockData]);

  if (!currentProject) {
    return <div className="p-12 text-center text-gray-500">載入中...</div>;
  }

  return (
    <div className="h-screen flex flex-col">
      <header className="flex h-14 items-center gap-4 border-b border-gray-200 bg-white px-4">
        <button onClick={() => router.push('/projects')} className="text-gray-500 hover:text-gray-700">
          <ArrowLeft size={18} />
        </button>
        <h1 className="text-base font-semibold text-gray-800">{currentProject.projectName}</h1>
        <span className="text-sm text-gray-400">
          {currentProject.clientName} · {currentProject.areaPing}坪 · {currentProject.style}
        </span>
      </header>
      <ThreeColumnLayout
        left={<LeftSidebar />}
        center={<QuotationEditor />}
        right={<RightPanel />}
      />
    </div>
  );
}
