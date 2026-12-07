import { Link } from "react-router-dom"

const ItemCard =  
     ({
        id,
        imageUrl,
        title,
        description,
        price,
        highestBid,
        bidCount,
        status,
        seller,
    }) => {


    return (
        <Link 
        to={`/item/${id}`}
        style={{textDecoration: "none", "color": "inherit", display: "block"}}>
        <div className="item-card">
            {imageUrl && <img src={imageUrl} alt ={title} className="item-image" />}
            <div className="item-content">
                <span className={`status-badge status-${status || "active"}`}>
                    {status === "closed"? "Завершено": "Активное"}
                    </span>
            <h3 className="item-title">{title}</h3>
                <p className="item-description">{description}</p>
                <div className="item-footer">
                    <div>
                        <div className="item-price">{price} ₽</div>
                        <div className="bid-info">
                            {highestBid ? `${highestBid} ₽`: "Ставок нет"}
                            {bidCount !== undefined&& (
                            <span className="bid-count">{bidCount}</span>
                            )}
                        </div>
                    </div>
                    <div className="item-meta">
                        <span className="item-seller">Продавец: {seller?.username || seller || "Пользователь"}</span>
                    </div>
                </div>
            </div>
        </div>
        </Link>
    )
}


export default ItemCard
