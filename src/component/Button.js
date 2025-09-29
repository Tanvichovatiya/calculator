import React from "react";
import PropTypes from "prop-types";
import "./Button.css";
import styles from './Button.module.css';

export default class Button extends React.Component {
  static propTypes = {
    name: PropTypes.string,
    orange: PropTypes.bool,
    wide: PropTypes.bool,
    clickHandler: PropTypes.func,
  };

  handleClick = () => {
    this.props.clickHandler(this.props.name);
  };

  render() {
    const className = [
      "component-button",
      this.props.orange ? "orange" : "",
      this.props.wide ? "wide" : "",
    ];

    return (
      <div className={className.join(" ").trim()}>
        <button onClick={this.handleClick}>{this.props.name}</button>
      </div>
    );
  }
}
function Button({ value, onClick }) {
  return (
    <button
      onClick={() => onClick(value)}
      className="bg-gray-200 hover:bg-gray-300 active:bg-gray-400 text-black font-bold py-2 px-4 rounded transition duration-150 ease-in-out"
    >
      {value}
    </button>
  );
}

