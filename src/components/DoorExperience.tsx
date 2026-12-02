import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { doorSkills } from '../data/portfolio';
import { Reveal } from './Sections';

export function DoorExperience() {
  const [hoveredDoor, setHoveredDoor] = useState<number | null>(null);
  const [selectedDoor, setSelectedDoor] = useState<number | null>(null);
  const activeDoor = selectedDoor === null ? null : doorSkills[selectedDoor];

  return (
    <section className="expertise-section paper-section" id="expertise">
      <div className="section-shell">
        <Reveal className="section-kicker"><span>02</span> / EXPERTISE</Reveal>
        <Reveal className="doors-intro">
          <h2>Magic happens<br /><em>behind the doors.</em></h2>
          <p>Five paths I&apos;m exploring through study, practice and projects.</p>
        </Reveal>
        <div className="door-track" aria-label="Explore skill categories">
          {doorSkills.map((door, index) => {
            const isOpen = hoveredDoor === index || selectedDoor === index;
            return (
              <button
                className={`door-button door-${door.theme} ${isOpen ? 'is-open' : ''} ${selectedDoor === index ? 'is-selected' : ''}`}
                type="button"
                key={door.title}
                aria-pressed={selectedDoor === index}
                aria-label={`${selectedDoor === index ? 'Close' : 'Open'} ${door.title} skills`}
                aria-controls="door-detail"
                onPointerEnter={() => setHoveredDoor(index)}
                onPointerLeave={() => setHoveredDoor(null)}
                onFocus={() => setHoveredDoor(index)}
                onBlur={() => setHoveredDoor(null)}
                onClick={() => setSelectedDoor(selectedDoor === index ? null : index)}
              >
                <span className="door-frame">
                  <span className="door-backdrop"><span>{door.description}</span></span>
                  <span className="door-leaf"><span className="door-plaque">{door.title}</span><span className="door-handle"><i /></span><span className="door-number">0{index + 1}</span></span>
                </span>
                <span className="door-caption"><span>{door.title}</span><ArrowUpRight size={14} /></span>
              </button>
            );
          })}
        </div>
        {activeDoor && selectedDoor !== null && (
          <motion.div id="door-detail" className="door-detail-panel" key={activeDoor.title} initial={{ opacity: 1, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.24 }}>
            <div><p>BEHIND DOOR 0{selectedDoor + 1}</p><h3>{activeDoor.title}</h3><span>{activeDoor.description}</span></div>
            <div className="door-skills">{activeDoor.skills.map((skill, index) => <motion.span key={skill} initial={{ opacity: 1, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: index * 0.055, duration: 0.32 }}>{skill}</motion.span>)}</div>
          </motion.div>
        )}
        <div className="door-scroll-hint"><span>SELECT A DOOR TO EXPLORE</span><span>01 — 05 <ArrowUpRight size={12} /></span></div>
      </div>
    </section>
  );
}
