const { useState, useEffect, useRef } = React;

// 繪製圓弧的 Canvas 元件
function SkillArc({ percent }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    const size = canvas.width;
    const lineWidth = 11;
    const radius = (size - lineWidth) / 2;
    const center = size / 2;

    // 清空 canvas
    ctx.clearRect(0, 0, size, size);

    // 背景圓圈
    ctx.beginPath();
    ctx.arc(center, center, radius, 0, Math.PI * 2);
    ctx.strokeStyle = 'rgba(224, 229, 248, 0.6)';
    ctx.lineWidth = lineWidth;
    ctx.lineCap = 'round';
    ctx.stroke();

    // 進度圓圈
    const startAngle = -Math.PI / 2;
    const endAngle = startAngle + (Math.PI * 2 * (percent / 100));

    ctx.beginPath();
    ctx.arc(center, center, radius, startAngle, endAngle);
    ctx.strokeStyle = '#ff595e';
    ctx.lineWidth = lineWidth;
    ctx.lineCap = 'round';
    ctx.stroke();

    // 漸層層
    if (percent > 10) {
      const gradient = ctx.createLinearGradient(0, 0, size, size);
      gradient.addColorStop(0, '#ff595e');
      gradient.addColorStop(0.45, '#ffca3a');
      gradient.addColorStop(1, '#8ac926');

      ctx.beginPath();
      ctx.arc(center, center, radius - lineWidth * 0.3, startAngle, endAngle);
      ctx.strokeStyle = gradient;
      ctx.lineWidth = lineWidth * 0.5;
      ctx.lineCap = 'round';
      ctx.stroke();
    }

    // 高光
    if (percent > 0) {
      const glowAngle = endAngle - 0.1;
      ctx.beginPath();
      ctx.moveTo(
        center + radius * Math.cos(glowAngle - 0.05),
        center + radius * Math.sin(glowAngle - 0.05)
      );
      ctx.lineTo(
        center + radius * Math.cos(glowAngle + 0.05),
        center + radius * Math.sin(glowAngle + 0.05)
      );
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.4)';
      ctx.lineWidth = lineWidth * 0.8;
      ctx.lineCap = 'round';
      ctx.stroke();
    }
  }, [percent]);

  return <canvas ref={canvasRef} width={130} height={130} />;
}

// 技能項目元件
function SkillItem({ title, percent }) {
  return (
    <div className="skill-item">
      <div className="skill-arc">
        <SkillArc percent={percent} />
        <span className="skill-percent">{percent}%</span>
      </div>
      <div className="skill-name">{title}</div>
    </div>
  );
}

// 進度條元件
function ProgramItem({ name, score }) {
  const [width, setWidth] = useState(0);

  useEffect(() => {
    const timer = setTimeout(() => {
      setWidth(score);
    }, 100);
    return () => clearTimeout(timer);
  }, [score]);

  return (
    <div className="program-item">
      <span>{name}</span>
      <div className="prog-bar">
        <div 
          className="prog-fill" 
          style={{ width: `${width}%` }}
        ></div>
      </div>
    </div>
  );
}

// 工作經歷項目
function ExpItem({ title, company, period, description }) {
  return (
    <article className="exp-item">
      <h4>{title}</h4>
      <p>{company} | {period}</p>
      <p>{description}</p>
    </article>
  );
}

// 主應用元件
function App() {
  const skills = [
    { title: 'HTML/CSS', percent: 90 },
    { title: 'JavaScript', percent: 85 },
    { title: 'Vue/React', percent: 80 },
    { title: 'UX/UI', percent: 75 },
    { title: 'Laravel', percent: 78 },
    { title: 'Illustrator', percent: 82 },
    { title: 'AutoCAD', percent: 70 },
    { title: '3D建模', percent: 68 },
    { title: '專案管理', percent: 72 },
  ];

  const programs = [
    { name: 'JavaScript', score: 90 },
    { name: 'HTML/CSS', score: 85 },
    { name: 'PHP/Laravel', score: 75 },
    { name: 'Node.js', score: 70 },
  ];

  const experiences = [
    {
      title: 'Web Designer / Frontend Developer',
      company: '墨雨設計',
      period: '2019-現在',
      description: '負責網頁設計、前端開發與互動動畫實現。'
    },
    {
      title: 'Web Developer',
      company: 'XYZ 公司',
      period: '2017-2019',
      description: '全端開發、後端 API 設計與資料庫管理。'
    }
  ];

  return (
    <div className="resume">
      <div className="left">
        <div className="profile">
          <h1>小明</h1>
          <h4>動畫互動網頁特效入門 | 墨雨設計</h4>
          <p>前端/後端全端工程師，擅長互動動畫與視覺設計，熱愛跨領域協作。</p>
          <div className="contacts">
            <p><strong>Email:</strong> ming@example.com</p>
            <p><strong>電話:</strong> 0912-345-678</p>
          </div>
        </div>

        <section className="section skills">
          <h3>專業技能</h3>
          <div className="listskill">
            {skills.map((skill, idx) => (
              <SkillItem 
                key={idx} 
                title={skill.title} 
                percent={skill.percent} 
              />
            ))}
          </div>
        </section>

        <section className="section programming">
          <h3>程式技能</h3>
          <div className="listProgram">
            {programs.map((prog, idx) => (
              <ProgramItem 
                key={idx} 
                name={prog.name} 
                score={prog.score} 
              />
            ))}
          </div>
        </section>
      </div>

      <div className="right">
        <section className="section summary">
          <h3>個人摘要</h3>
          <p>六年網頁設計與前後端整合開發經驗，擅長創造好玩的互動效果與高性能網站。</p>
        </section>

        <section className="section experience">
          <h3>工作經歷</h3>
          {experiences.map((exp, idx) => (
            <ExpItem 
              key={idx} 
              title={exp.title} 
              company={exp.company}
              period={exp.period}
              description={exp.description}
            />
          ))}
        </section>
      </div>
    </div>
  );
}

// 渲染應用
const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<App />);
