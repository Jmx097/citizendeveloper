import React from 'react';
import styles from './JobCard.module.css';

interface JobProps {
    job: {
        id: string;
        title: string;
        company: string;
        location: string;
        url: string;
        matchScore: number;
        relevanceNote: string;
        tags: string[];
    };
}

const JobCard: React.FC<JobProps> = ({ job }) => {
    return (
        <div className={styles.card}>
            <div className={styles.header}>
                <div>
                    <h3 className={styles.title}>{job.title}</h3>
                    <p className={styles.company}>{job.company} • {job.location}</p>
                </div>
                <div className={styles.scoreBadge}>
                    {job.matchScore}% Match
                </div>
            </div>

            <p className={styles.note}>
                <span className={styles.sparkle}>✨</span> {job.relevanceNote}
            </p>

            <div className={styles.tags}>
                {job.tags.map(tag => (
                    <span key={tag} className={styles.tag}>{tag}</span>
                ))}
            </div>

            <a href={job.url} target="_blank" rel="noopener noreferrer" className="btn-primary" style={{ display: 'inline-block', textDecoration: 'none', textAlign: 'center', marginTop: '1rem', width: '100%', boxSizing: 'border-box' }}>
                Apply Direct
            </a>
        </div>
    );
};

export default JobCard;
