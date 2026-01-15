/** @jsx React.createElement */
/** @jsxFrag React.Fragment */
import React from 'react';
import { useParams } from 'react-router-dom';
import { CustomerLayout } from '../components/Layout';
import { backend } from '../services/mockBackend';

const GeneralPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const page = backend.getPage(slug || '');

  if (!page) {
    return (
      <CustomerLayout>
        <div className="container mx-auto px-4 py-20 text-center">
          <h1 className="text-4xl font-bold mb-4">404</h1>
          <p className="text-gray-400">Page not found.</p>
        </div>
      </CustomerLayout>
    );
  }

  return (
    <CustomerLayout>
      <div className="bg-gray-900 py-12 border-b border-gray-800">
         <div className="container mx-auto px-4">
            <h1 className="text-4xl font-bold mb-4">{page.title}</h1>
            <p className="text-gray-400">{page.metaDescription}</p>
         </div>
      </div>
      <div className="container mx-auto px-4 py-12 max-w-3xl">
        <div className="prose prose-invert prose-lg">
           {/* Simple Markdown-ish Rendering for Demo */}
           {page.content.split('\n').map((line, i) => {
              if (line.startsWith('###')) return <h3 key={i} className="text-xl font-bold mt-6 mb-3 text-white">{line.replace('### ', '')}</h3>;
              if (line.startsWith('##')) return <h2 key={i} className="text-2xl font-bold mt-8 mb-4 text-white border-b border-gray-800 pb-2">{line.replace('## ', '')}</h2>;
              if (line.startsWith('-')) return <li key={i} className="ml-4 list-disc text-gray-300 mb-1">{line.replace('- ', '')}</li>;
              if (line.trim() === '') return <br key={i} />;
              return <p key={i} className="text-gray-300 mb-4 leading-relaxed">{line}</p>;
           })}
        </div>
      </div>
    </CustomerLayout>
  );
};

export default GeneralPage;