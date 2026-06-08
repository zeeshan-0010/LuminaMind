
import React from 'react';
import { Video, Mic, FileText } from 'lucide-react';
import { MOCK_RESOURCES } from '../constants';
import { Resource } from '../types';

const ResourceCard: React.FC<{ resource: Resource }> = ({ resource }) => {
    const getIcon = () => {
        switch (resource.type) {
            case 'video': return <Video className="w-5 h-5 mr-2 text-brand-primary" />;
            case 'audio': return <Mic className="w-5 h-5 mr-2 text-brand-primary" />;
            case 'guide': return <FileText className="w-5 h-5 mr-2 text-brand-primary" />;
            default: return null;
        }
    };
    return (
        <div className="bg-white rounded-xl shadow-md overflow-hidden transform hover:-translate-y-1 transition-transform duration-300">
            <img className="h-40 w-full object-cover" src={resource.imageUrl} alt={resource.title} />
            <div className="p-6">
                <div className="flex items-center text-sm font-semibold text-gray-600">
                   {getIcon()}
                   <span className="capitalize">{resource.type}</span>
                </div>
                <h3 className="mt-2 text-lg font-bold text-brand-dark">{resource.title}</h3>
                <p className="mt-2 text-gray-600 text-sm">{resource.description}</p>
                 <button className="mt-4 w-full bg-brand-primary/10 text-brand-primary font-semibold py-2 px-4 rounded-lg hover:bg-brand-primary/20 transition-colors">
                    Access Now
                </button>
            </div>
        </div>
    );
};

const ResourceHub: React.FC = () => {
    return (
        <div>
            <h1 className="text-3xl font-bold text-brand-dark">Psychoeducational Resource Hub</h1>
            <p className="text-gray-600 mt-1 mb-6">A curated library of videos, guides, and relaxation audios to support your wellbeing.</p>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {MOCK_RESOURCES.map(resource => (
                    <ResourceCard key={resource.id} resource={resource} />
                ))}
            </div>
        </div>
    );
};

export default ResourceHub;
