import * as React from 'react';

export default function Header(props) {
  return (
    <header className="Appp-header">
      <img src={props.logoSrc} className="Appp-logo" alt="logo" />
      <h1 className="Appp-title">{props.pageTitle}</h1>
    </header>
  );
};