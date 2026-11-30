export default function Progress({ currentStep = 3, totalSteps = 5 }) {
  return (
    <>
      <nav className="progress" aria-label={`Шаг ${currentStep} из ${totalSteps}: выбор даты и времени`}>
        {Array.from({ length: totalSteps }, (_, index) => (
          <span
            key={index}
            className={`progress-bar${index < currentStep ? ' progress-bar--done' : ''}`}
            aria-current={index === currentStep - 1 ? 'step' : undefined}
          />
        ))}
      </nav>
      <p className="step">ШАГ {currentStep} ИЗ {totalSteps} / ВРЕМЯ</p>
    </>
  );
}
