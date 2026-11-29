import { forwardRef } from 'react';

import { motion } from 'motion/react';

import { DURATION, EASE_OUT, VIEWPORT } from 'components/motion/presets';
import ArrowLink from 'components/ui/ArrowLink';
import { postPath } from 'config/paths';
import { goalsPage, statusLabels } from 'content/goals';

import StatusMark from './StatusMark';

/**
 * One goal as a ledger row: its number, category + text (the headline), and a
 * status line, with a "Read the write-up" link when the goal has a post.
 * Lives inside a <ul>, so it is an <li>; `index` only staggers the entrance.
 * `layout="position"` makes it glide (rather than jump) when the filter changes.
 * Forwards its ref to the <li>: GoalList's AnimatePresence (popLayout) measures
 * exiting rows through it.
 */
const GoalItem = forwardRef(({ goal, index = 0 }, ref) => {
  const { icon: Icon, category, text, status, link, number } = goal;
  const wip = status !== 'done';

  return (
    <motion.li
      ref={ref}
      layout="position"
      initial={{ opacity: 0, y: 18 }}
      whileInView={{
        opacity: 1,
        y: 0,
        transition: { duration: DURATION.slow, ease: EASE_OUT, delay: Math.min(index, 4) * 0.06 },
      }}
      exit={{ opacity: 0, transition: { duration: DURATION.fast } }}
      viewport={VIEWPORT}
      transition={{ layout: { duration: DURATION.base, ease: EASE_OUT } }}
      className={`${wip ? 'goal-row--wip border-dashed border-l-2 pl-3 md:pl-4' : ''} relative isolate grid grid-cols-[2.25rem_1fr] gap-x-3 gap-y-5 border-t py-7 md:grid-cols-12 md:gap-x-6 md:py-9`}
    >
      <span className="font-mono text-xs leading-6 text-ink-muted md:col-span-1">
        {String(number).padStart(2, '0')}
      </span>

      <div className="min-w-0 md:col-span-7">
        <p className="kicker flex flex-wrap items-center gap-x-2 gap-y-1">
          <Icon
            aria-hidden="true"
            strokeWidth={wip ? 1.25 : 1.75}
            className={`size-4 shrink-0 ${wip ? 'text-ink-muted' : ''}`.trim()}
          />
          <span>{category}</span>
          <span aria-hidden="true">·</span>
          <span className="flex items-center gap-2 text-ink-soft">
            <StatusMark status={status} />
            {statusLabels[status] ?? statusLabels.wip}
          </span>
        </p>
        <h3 className={`type-item mt-3 ${wip ? 'text-ink-soft' : ''}`}>{text}</h3>
      </div>

      {!wip && link && (
        <div className="col-start-2 md:col-span-4 md:col-start-auto md:flex md:justify-end">
          <ArrowLink
            to={postPath(link)}
            className="text-sm"
            aria-label={`${goalsPage.linkLabel}: ${text}`}
          >
            {goalsPage.linkLabel}
          </ArrowLink>
        </div>
      )}
    </motion.li>
  );
});

GoalItem.displayName = 'GoalItem';

export default GoalItem;
