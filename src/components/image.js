import React from "react"


class Image extends React.Component{
  render(){
    return (
      <img className="profile" src={this.props.image} alt="Моя фотка в рамке" />
    )
  }
}
export default Image