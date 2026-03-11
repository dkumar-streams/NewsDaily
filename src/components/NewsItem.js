
import React, { Component } from 'react'

export class NewsItem extends Component {
  render() {
    let {title,description,imageurl,newsurl,author,date}=this.props;
    return (
      <div>
        <div className="card mb-4">
          <img src={!imageurl?"https://assets2.cbsnewsstatic.com/hub/i/r/2025/12/28/4068e039-11a9-4c6e-ac37-0c355656b45b/thumbnail/1200x630/222a70024ecd6d4d31dc2cda16538666/cbsn-fusion-bank-of-america-ceo-says-the-market-will-punish-people-if-we-dont-have-an-independent-fed-thumbnail.jpg":imageurl} alt="..."onError={(e) => e.target.src = "https://assets2.cbsnewsstatic.com/hub/i/r/2025/12/28/4068e039-11a9-4c6e-ac37-0c355656b45b/thumbnail/1200x630/222a70024ecd6d4d31dc2cda16538666/cbsn-fusion-bank-of-america-ceo-says-the-market-will-punish-people-if-we-dont-have-an-independent-fed-thumbnail.jpg"}/>
            <div className="card-body">
              <h5 className="card-title">{title}....</h5>
              <p className="card-text">{description}....</p>
              <p className="card-text"><small className="text-body-secondary">By {!author?"Unknown":author} on {new Date(date).toUTCString()}</small></p>
              <a href={newsurl} target="_blank" rel="noreferrer" className="btn btn-sm btn-dark">Read More</a>
            </div>
        </div>
      </div>
    )
  }
}

export default NewsItem
