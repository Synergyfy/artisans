import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export type JobStatus = 'idle' | 'incoming' | 'accepted' | 'in_progress' | 'completed';

interface ArtisanState {
    jobStatus: JobStatus;
    setJobStatus: (status: JobStatus) => void;
    resetJobStatus: () => void;
}

export const useArtisanStore = create<ArtisanState>()(
    persist(
        (set) => ({
            jobStatus: 'idle',
            setJobStatus: (status) => set({ jobStatus: status }),
            resetJobStatus: () => set({ jobStatus: 'idle' }),
        }),
        {
            name: 'artisan-job-flow',
        }
    )
);
