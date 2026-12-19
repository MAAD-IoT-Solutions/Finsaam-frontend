import { useId, useRef, useState } from 'react';
import { Link } from 'react-router';
import { segments } from '../content.js';

const inr = n => '₹' + Math.round(n).toLocaleString('en-IN');

function Seg({ legend, name, options, value, onChange }) {
  return (
    <fieldset><legend>{legend}</legend><div className="seg">
      {options.map(([v, label]) => (
        <label key={v}><input type="radio" name={name} value={v} checked={value === v} onChange={() => onChange(v)} /><span>{label}</span></label>
      ))}
    </div></fieldset>
  );
}

export function GstTool({ as: H = 'h3' }) {
  const id = useId();
  const [base, setBase] = useState(100000);
  const [rate, setRate] = useState(18);
  const [same, setSame] = useState(true);
  const gst = base * rate / 100;
  return (
    <div className="tool gst">
      <div className="ctl">
        <H>See the split on one bill</H>
        <div className="field"><label htmlFor={`${id}-amt`}>Bill amount before GST</label>
          <div className="rs"><input id={`${id}-amt`} inputMode="numeric" value={base ? base.toLocaleString('en-IN') : ''}
            onChange={e => setBase(Number(e.target.value.replace(/\D/g, '').slice(0, 12)))} /></div></div>
        <Seg legend="GST rate" name={`${id}-rate`} options={[[5, '5%'], [18, '18%'], [40, '40%']]} value={rate} onChange={setRate} />
        <Seg legend="Your customer is in" name={`${id}-loc`} options={[[true, 'The same state'], [false, 'Another state']]} value={same} onChange={setSame} />
      </div>
      <div className="res" aria-live="polite">
        <div className="splitbar">
          <div className="c"><span>{same ? 'CGST, to the centre' : 'IGST, collected by the centre'}</span><b>{inr(same ? gst / 2 : gst)}</b></div>
          {same && <div className="s"><span>SGST, to the state</span><b>{inr(gst / 2)}</b></div>}
        </div>
        <dl><div><dt>GST on this bill</dt><dd>{inr(gst)}</dd></div><div><dt>Customer pays</dt><dd>{inr(base + gst)}</dd></div></dl>
        <p>{same ? 'Within one state, GST is shared equally between the centre and the state.' : 'Across states, the centre collects IGST and passes on the destination state’s share.'}</p>
      </div>
    </div>
  );
}

function Range({ id, label, shown, ...props }) {
  return (
    <div className="field">
      <div className="lab"><label htmlFor={id}>{label}</label><output htmlFor={id}>{shown}</output></div>
      <input type="range" id={id} {...props} />
    </div>
  );
}

export function EmiTool({ as: H = 'h3' }) {
  const id = useId();
  const [p, setP] = useState(1000000);
  const [rate, setRate] = useState(11);
  const [yrs, setYrs] = useState(5);
  const r = rate / 1200, n = yrs * 12, g = (1 + r) ** n;
  const emi = p * r * g / (g - 1), total = emi * n;
  return (
    <div className="tool emi">
      <div className="ctl">
        <H>Work out the EMI</H>
        <Range id={`${id}-p`} label="Loan amount" shown={inr(p)} min="50000" max="10000000" step="50000" value={p} onChange={e => setP(+e.target.value)} />
        <Range id={`${id}-r`} label="Interest rate a year" shown={`${rate}%`} min="6" max="30" step=".25" value={rate} onChange={e => setRate(+e.target.value)} />
        <Range id={`${id}-n`} label="Years to repay" shown={`${yrs} year${yrs === 1 ? '' : 's'}`} min="1" max="30" step="1" value={yrs} onChange={e => setYrs(+e.target.value)} />
      </div>
      <div className="res" aria-live="polite">
        <p className="big"><span>Monthly EMI</span><b>{inr(emi)}</b></p>
        <div>
          <div className="ratio" aria-hidden="true"><i style={{ width: `${p / total * 100}%` }} /></div>
          <dl className="keys"><div><dt className="kc">Loan</dt><dd>{inr(p)}</dd></div><div><dt className="ks">Interest</dt><dd>{inr(total - p)}</dd></div></dl>
        </div>
        <p>You repay <b>{inr(total)}</b> in all. This is an estimate; the lender’s rate and fees decide the final figure.</p>
      </div>
    </div>
  );
}

export function LoanSegments({ as: H = 'h3' }) {
  const [cur, setCur] = useState('pvt');
  const tabs = useRef({});
  const key = (e, i) => {
    const to = { ArrowRight: i + 1, ArrowLeft: i - 1, Home: 0, End: segments.length - 1 }[e.key];
    if (to === undefined) return;
    e.preventDefault();
    const next = segments[(to + segments.length) % segments.length].id;
    setCur(next); tabs.current[next].focus();
  };
  return (
    <div className="segs">
      <div role="tablist" aria-label="Type of borrower">
        {segments.map((s, i) => (
          <button key={s.id} role="tab" id={`t-${s.id}`} aria-controls={`p-${s.id}`} aria-selected={cur === s.id} tabIndex={cur === s.id ? 0 : -1}
            ref={el => { tabs.current[s.id] = el; }} onClick={() => setCur(s.id)} onKeyDown={e => key(e, i)}>{s.name}</button>
        ))}
      </div>
      {segments.map(s => (
        <div key={s.id} role="tabpanel" id={`p-${s.id}`} aria-labelledby={`t-${s.id}`} tabIndex="0" hidden={cur !== s.id}>
          <div><H>{s.title}</H><dl><dt>Loans that usually fit</dt><dd>{s.fits}</dd><dt>What the lender looks at</dt><dd>{s.look}</dd></dl></div>
          <div className="papers"><b>Keep ready</b><ul>{s.papers.map(x => <li key={x}>{x}</li>)}</ul>
            <Link className="btn" to={`/contact?service=${s.svc}`}>Ask about this loan</Link></div>
        </div>
      ))}
    </div>
  );
}
