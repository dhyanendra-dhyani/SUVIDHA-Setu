import React from 'react';
import { useTranslation } from 'react-i18next';

export default function KioskFooter() {
    const { t } = useTranslation();
    return (
        <footer className="bg-navy text-white py-4 mt-auto">
            <div className="max-w-[1080px] mx-auto px-4">
                <div className="flex flex-wrap items-center justify-between gap-4">
                    <div className="flex items-center gap-4">
                        <span className="font-bold text-sm">C-DAC</span>
                        <span className="text-gray-400">|</span>
                        <span className="font-bold text-sm">MeitY</span>
                    </div>
                    <div className="flex flex-wrap gap-3 text-xs text-gray-300">
                        <span>⚡ 1912</span>
                        <span>💧 1800-11-4477</span>
                        <span>🔥 1906</span>
                        <span>🏙️ 1533</span>
                    </div>
                </div>
                <div className="flex flex-wrap items-center justify-between mt-2 text-xs text-gray-400">
                    <span>{t('footer.version')}</span>
                    <span>{t('footer.powered')}</span>
                </div>
            </div>
        </footer>
    );
}
