import React from 'react';
import { CheckCircle, Circle, Loader } from 'lucide-react';

export default function StatusTimeline({ steps, vertical = false }) {
    return (
        <div className={`flex ${vertical ? 'flex-col gap-4' : 'items-center gap-2 overflow-x-auto pb-2'}`}>
            {steps.map((step, i) => {
                const isDone = step.done;
                const isActive = !isDone && (i === 0 || steps[i - 1]?.done);
                return (
                    <React.Fragment key={i}>
                        <div className={`flex ${vertical ? 'items-start gap-3' : 'flex-col items-center gap-1'} min-w-[80px]`}>
                            <div className={`flex-shrink-0 ${isDone ? 'text-success' : isActive ? 'text-saffron' : 'text-gray-300'}`}>
                                {isDone ? <CheckCircle size={24} /> : isActive ? <Loader size={24} className="animate-spin" /> : <Circle size={24} />}
                            </div>
                            <div className={vertical ? '' : 'text-center'}>
                                <p className={`text-xs font-medium ${isDone ? 'text-success' : isActive ? 'text-saffron font-bold' : 'text-gray-400'}`}>
                                    {step.name}
                                </p>
                                {step.date && <p className="text-[10px] text-gray-400">{new Date(step.date).toLocaleDateString('en-IN')}</p>}
                            </div>
                        </div>
                        {i < steps.length - 1 && (
                            <div className={`${vertical ? 'ml-3 w-0.5 h-6' : 'h-0.5 w-8 flex-shrink-0'} ${isDone ? 'bg-success' : 'bg-gray-200'}`} />
                        )}
                    </React.Fragment>
                );
            })}
        </div>
    );
}
