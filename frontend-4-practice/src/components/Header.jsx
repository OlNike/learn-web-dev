import backIcon from '../assets/back.svg';

export default function Header() {
  return (
    <header className="header">
      <a className="back-link" href="https://www.figma.com/proto/b8ItqxlZuNev55y56wccrO?node-id=2-80&starting-point-node-id=2%3A80" aria-label="Назад к выбору мастера в прототипе">
        <img className="back-icon" src={backIcon} width="24" height="24" alt="" />
      </a>
      <span className="brand">КОНТУР</span>
      <span className="brand-caption">БАРБЕРШОП</span>
    </header>
  );
}
