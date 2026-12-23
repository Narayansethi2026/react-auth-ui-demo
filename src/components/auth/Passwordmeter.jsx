import { getPasswordStrength } from '../../utils/passwordStrength';

const PasswordMeter = ({ password }) => {
  const strength = getPasswordStrength(password);

  return (
    <div className="pw-meter">
      <div className="pw-bar">
        <div
          className="pw-bar-fill"
          style={{ width: `${strength.percent}%`, background: strength.color }}
        />
      </div>
      <div className="pw-checks">
        <span className={strength.checks.length ? 'ok' : ''}>8+ chars</span>
        <span className={strength.checks.uppercase ? 'ok' : ''}>A-Z</span>
        <span className={strength.checks.number ? 'ok' : ''}>0-9</span>
        <span className={strength.checks.symbol ? 'ok' : ''}>!@#</span>
      </div>
    </div>
  );
};

export default PasswordMeter;