import './circle.scss';
export const Circle = ({ strokeDashoffset, percentage, text }) => {
  return (
    <div className="circle">
      <svg viewBox="0 0 36 36" className="circle-svg">
        <path className="circle-bg"
          d="M18 2.0845
a 15.9155 15.9155 0 0 1 0 31.831
a 15.9155 15.9155 0 0 1 0 -31.831"
        />
        <path className="circle-percentage"
          strokeDasharray={`${strokeDashoffset}, 100`}
          d="M18 2.0845
a 15.9155 15.9155 0 0 1 0 31.831
a 15.9155 15.9155 0 0 1 0 -31.831"
        />
        <text x="50%" y="45%" className="percentage">{strokeDashoffset}%</text>
        <text x="50%" y="60%" className="percentage-goals">{percentage.longGoal} Metas finales</text>
        <text x="50%" y="70%" className="percentage-goals">{percentage.shortGoal} Metas cortas</text>

      </svg>
      <p className="title-percentage">{text}</p>
    </div>
  )
}
