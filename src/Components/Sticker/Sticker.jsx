import { Component } from "react";

export class Sticker extends Component {
  // state = {
  //   isOpen: false,
  // }

  render() {
    const {
      onSelect,
      onToggle,
      isSelected,
      sticker: { img, label },
    } = this.props;
    return (
      <div
        onClick={() => {
          onSelect(label);
          onToggle(img);
          // this.setState((prevState) => ({
          //   isOpen: !prevState.isOpen,
          // }));
        }}
      >
        <img src={img} alt={label} />
        {isSelected && <p>{label}</p>}
      </div>
    );
  }
}
