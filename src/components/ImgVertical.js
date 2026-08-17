import React from "react"


class VertImg extends React.Component{
  render(){
    return (
      <img className="vertical" src={this.props.image} alt="Диплом вертикальный" />
    )
  }
}
export default VertImg