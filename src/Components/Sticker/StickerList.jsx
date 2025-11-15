import { Box } from "../Box/Box";
import { Sticker } from "./Sticker";
import { Component } from "react";

export class StickerList extends Component {
  state = {
    selectedSticker: null,
  };
  selectSticker = (img) => {
    this.setState({ selectedSticker: img });
  };

  render() {
    const { stickers, onSelect } = this.props;
    return (
      <Box as="ul" display="flex" p={2} gridGap={4}>
        {stickers.map((sticker, index) => (
          <li key={index}>
            <Sticker
              sticker={sticker}
              onSelect={onSelect}
              onToggle={this.selectSticker}
              isSelected={this.state.selectedSticker === sticker.img}
            />
          </li>
        ))}
      </Box>
    );
  }
}
