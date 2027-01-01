import { useMemo, useState } from 'react';
import { Orbit, Sparkles } from 'lucide-react';
import SkillConstellation3D from './SkillConstellation3D';
import TiltCard3D from './TiltCard3D';
import { SECTION_COPY, SKILL_GROUPS } from '../data/portfolioData';
import { soundEngine } from '../utils/soundEngine';

export default function SkillsSection({ accentColor = '#00F0FF' }) {
  const [activeGroupId, setActiveGroupId] = useState(SKILL_GROUPS[0].id);
  const [selectedSkill, setSelectedSkill] = useState(null);

  const copy = SECTION_COPY.skills;

  const constellationSkills = useMemo(
    () =>
      SKILL_GROUPS.flatMap((group) =>
        group.items.map((item) => ({
          name: item.name,
          group: group.title,
          groupId: group.id,
          focus: item.focus,
        }))
      ),
    []
  );

  const activeGroup =
    SKILL_GROUPS.find((g) => g.id === activeGroupId) || SKILL_GROUPS[0];

  const handleSelect3DSkill = (skillObj) => {
    if (!skillObj) return;
    soundEngine.playClick();
    setSelectedSkill(skillObj);
    const matchingGroup = SKILL_GROUPS.find(
      (g) => g.title === skillObj.group || g.id === skillObj.groupId
    );
    if (matchingGroup) {
      setActiveGroupId(matchingGroup.id);
    }
  };

  return (
    <section
      id="skills"
      className="relative z-10 py-24 sm:py-32 px-4 sm:px-8 lg:px-12 max-w-7xl mx-auto"
    >
      {/* Header */}
      <div className="reveal-up max-w-3xl mb-14">
        <p className="font-mono text-xs uppercase tracking-[0.22em] text-[var(--accent)] mb-3">
          {copy.eyebrow}
        </p>
        <h2 className="font-display text-3xl sm:text-5xl font-extrabold tracking-tight text-[#f8fafc] mb-4">
          {copy.title}
        </h2>
        <p className="text-base sm:text-lg text-slate-300/90 leading-relaxed">
          {copy.subtitle}
        </p>
      </div>

      {/* 3D Constellation + Structured Capability Pillars */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        {/* Left: Interactive 3D Skill Constellation */}
        <TiltCard3D
          maxTilt={4}
          depth={8}
          glare={false}
          className="reveal-up lg:col-span-5 p-5 sm:p-6 flex flex-col justify-between min-h-[420px]"
        >
          <div className="flex items-center justify-between gap-2 mb-2">
            <div className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-[var(--accent)]">
              <Orbit className="w-4 h-4" />
              3D Tech Constellation
            </div>
            <span className="font-mono text-[11px] text-slate-400">
              Drag · Hover · Click Node
            </span>
          </div>

          <div className="relative flex-1 min-h-[320px] w-full">
            <SkillConstellation3D
              skills={constellationSkills}
              accentColor={accentColor}
              selectedSkill={selectedSkill}
              onSelectSkill={handleSelect3DSkill}
              className="w-full h-full min-h-[320px]"
            />
          </div>

          <div className="mt-3 pt-3 border-t border-white/10 flex items-center justify-between gap-3 text-xs">
            <span className="font-mono text-slate-400">Selected Node:</span>
            <span className="font-tech font-semibold text-[#f8fafc] truncate">
              {selectedSkill
                ? `${selectedSkill.name} (${selectedSkill.group})`
                : 'Click any glowing 3D orb'}
            </span>
          </div>
        </TiltCard3D>

        {/* Right: 4 Capability Pillar Tabs & Items */}
        <div className="reveal-up lg:col-span-7 flex flex-col justify-between gap-5">
          {/* Group Selector Pills */}
          <div
            role="tablist"
            aria-label="Skill capability pillars"
            className="grid grid-cols-1 sm:grid-cols-2 gap-3"
          >
            {SKILL_GROUPS.map((group) => {
              const isActive = group.id === activeGroup.id;
              return (
                <button
                  key={group.id}
                  role="tab"
                  aria-selected={isActive}
                  type="button"
                  onClick={() => {
                    soundEngine.playClick();
                    setActiveGroupId(group.id);
                  }}
                  className={`text-left p-4 rounded-2xl border transition-all cursor-pointer ${
                    isActive
                      ? 'glass-panel border-[var(--accent)] shadow-[0_0_28px_-10px_var(--glow)]'
                      : 'bg-white/[0.025] border-white/10 hover:bg-white/[0.05] hover:border-white/25'
                  }`}
                >
                  <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-[var(--accent)] mb-1">
                    {group.eyebrow}
                  </div>
                  <div className="font-display text-base sm:text-lg font-bold text-[#f8fafc]">
                    {group.title}
                  </div>
                </button>
              );
            })}
          </div>

          {/* Active Pillar Panel */}
          <TiltCard3D maxTilt={6} depth={10} className="p-6 sm:p-7 flex-1">
            <div className="flex items-center justify-between gap-3 mb-2">
              <h3 className="font-display text-2xl font-bold text-[#f8fafc]">
                {activeGroup.title}
              </h3>
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-mono bg-[var(--accent)]/12 border border-[var(--accent)]/30 text-[var(--accent)]">
                <Sparkles className="w-3 h-3" />
                {activeGroup.items.length} Core Capabilities
              </span>
            </div>

            <p className="text-sm text-slate-300 leading-relaxed mb-6">
              {activeGroup.description}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {activeGroup.items.map((item) => {
                const isSelected = selectedSkill?.name === item.name;
                return (
                  <button
                    key={item.name}
                    type="button"
                    onClick={() => {
                      soundEngine.playClick();
                      setSelectedSkill({
                        name: item.name,
                        group: activeGroup.title,
                        groupId: activeGroup.id,
                      });
                    }}
                    className={`text-left p-3.5 rounded-xl border transition-all cursor-pointer ${
                      isSelected
                        ? 'bg-[var(--accent)]/15 border-[var(--accent)] text-white'
                        : 'bg-white/[0.03] border-white/10 hover:bg-white/[0.07] hover:border-white/25'
                    }`}
                  >
                    <div className="font-tech text-sm font-semibold text-[#f8fafc]">
                      {item.name}
                    </div>
                    <div className="font-mono text-[11px] text-slate-400 mt-0.5">
                      {item.focus}
                    </div>
                  </button>
                );
              })}
            </div>
          </TiltCard3D>
        </div>
      </div>
    </section>
  );
}
