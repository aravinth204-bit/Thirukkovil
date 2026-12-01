import * as React from 'react';

export default class LoginForm extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      active: 'login',
      firstName: '',
      lastName: '',
      login: '',
      password: '',
      onLogin: props.onLogin,
      onRegister: props.onRegister,
    };
  }

  onChangeHandler = (event) => {
    const { name, value } = event.target;
    this.setState({ [name]: value });
  };

  onSubmitLogin = (e) => {
    this.state.onLogin(e, this.state.login, this.state.password);
  };

  onSubmitRegister = (e) => {
    this.state.onRegister(
      e,
      this.state.firstName,
      this.state.lastName,
      this.state.login,
      this.state.password
    );
  };

  render() {
    const isLogin = this.state.active === 'login';

    const inputStyle = {
      width: '100%',
      padding: '10px 16px',
      borderRadius: '999px',
      border: '1px solid rgba(255, 255, 255, 0.25)',
      backgroundColor: 'rgba(0, 0, 0, 0.25)',
      color: '#fff',
      outline: 'none',
      fontSize: '0.95rem',
    };

    const labelStyle = {
      display: 'block',
      color: 'rgba(255, 255, 255, 0.9)',
      fontSize: '0.85rem',
      fontWeight: 600,
      marginBottom: '6px',
    };

    return (
      <div>
        <h2
          style={{
            fontFamily: '"Playfair Display", serif',
            fontWeight: 700,
            color: '#fff',
            marginBottom: '24px',
            textAlign: 'center',
          }}
        >
          {isLogin ? 'Login' : 'Register'}
        </h2>

        {isLogin ? (
          <form onSubmit={this.onSubmitLogin}>
            <div style={{ marginBottom: '16px' }}>
              <label htmlFor="loginName" style={labelStyle}>
                Username
              </label>
              <input
                type="text"
                id="loginName"
                name="login"
                placeholder="Enter your username"
                style={inputStyle}
                onChange={this.onChangeHandler}
                required
              />
            </div>

            <div style={{ marginBottom: '24px' }}>
              <label htmlFor="loginPassword" style={labelStyle}>
                Password
              </label>
              <input
                type="password"
                id="loginPassword"
                name="password"
                placeholder="Enter your password"
                style={inputStyle}
                onChange={this.onChangeHandler}
                required
              />
            </div>

            <button
              type="submit"
              style={{
                width: '100%',
                padding: '11px',
                borderRadius: '999px',
                border: 'none',
                backgroundColor: '#D4AF37',
                color: '#1a0a0a',
                fontWeight: 700,
                fontSize: '0.95rem',
                cursor: 'pointer',
                marginBottom: '18px',
              }}
            >
              Sign In
            </button>
          </form>
        ) : (
          <form onSubmit={this.onSubmitRegister}>
            <div style={{ marginBottom: '14px' }}>
              <label htmlFor="firstName" style={labelStyle}>
                First Name
              </label>
              <input
                type="text"
                id="firstName"
                name="firstName"
                placeholder="Enter first name"
                style={inputStyle}
                onChange={this.onChangeHandler}
                required
              />
            </div>

            <div style={{ marginBottom: '14px' }}>
              <label htmlFor="lastName" style={labelStyle}>
                Last Name
              </label>
              <input
                type="text"
                id="lastName"
                name="lastName"
                placeholder="Enter last name"
                style={inputStyle}
                onChange={this.onChangeHandler}
                required
              />
            </div>

            <div style={{ marginBottom: '14px' }}>
              <label htmlFor="login" style={labelStyle}>
                Username
              </label>
              <input
                type="text"
                id="login"
                name="login"
                placeholder="Choose a username"
                style={inputStyle}
                onChange={this.onChangeHandler}
                required
              />
            </div>

            <div style={{ marginBottom: '22px' }}>
              <label htmlFor="registerPassword" style={labelStyle}>
                Password
              </label>
              <input
                type="password"
                id="registerPassword"
                name="password"
                placeholder="Create a password"
                style={inputStyle}
                onChange={this.onChangeHandler}
                required
              />
            </div>

            <button
              type="submit"
              style={{
                width: '100%',
                padding: '11px',
                borderRadius: '999px',
                border: 'none',
                backgroundColor: '#D4AF37',
                color: '#1a0a0a',
                fontWeight: 700,
                fontSize: '0.95rem',
                cursor: 'pointer',
                marginBottom: '18px',
              }}
            >
              Register
            </button>
          </form>
        )}

        <div style={{ textAlign: 'center', fontSize: '0.85rem', color: 'rgba(255,255,255,0.85)' }}>
          {isLogin ? "Don't have an account? " : 'Already have an account? '}
          <span
            onClick={() => this.setState({ active: isLogin ? 'register' : 'login' })}
            style={{
              color: '#D4AF37',
              fontWeight: 700,
              cursor: 'pointer',
              textDecoration: 'underline',
            }}
          >
            {isLogin ? 'Register Now' : 'Sign In'}
          </span>
        </div>
      </div>
    );
  }
}
