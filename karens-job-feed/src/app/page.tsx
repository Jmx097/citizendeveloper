import React from 'react';
import JobCard from './components/JobCard';
import jobsData from '../data/jobs.json';
import styles from './page.module.css';

export default function Home() {
    return (
        <main className={styles.main}>
            <div className="container">
                <header className={styles.header}>
                    <div className={styles.badge}>Private Workspace</div>
                    <h1 className={styles.title}>Welcome back, Karen</h1>
                    <p className={styles.subtitle}>
                        Your personalized feed of opportunities matching your skills in
                        <span className={styles.highlight}> Wellness</span>,
                        <span className={styles.highlight}> Sales</span>, and
                        <span className={styles.highlight}> Administration</span>.
                    </p>
                </header>

                <section className={styles.grid}>
                    {jobsData.map((job) => (
                        <JobCard key={job.id} job={job} />
                    ))}
                </section>
            </div>
        </main>
    );
}
