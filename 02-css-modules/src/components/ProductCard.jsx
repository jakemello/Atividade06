
import { Card, CardActionArea, CardMedia, CardContent, Typography, CardActions, Button } from '@mui/material'
import styles from './ProductCard.module.css'

export default function ProductCard({ product }) {
  return (
    <Card className={styles.card}>
      <CardActionArea>
        <CardMedia
          component="img"
          height="160"
          image={product.image}
          alt={product.name}
        />
        <CardContent>
          <Typography gutterBottom variant="h6" component="div" sx={{ fontSize: '1rem' }}>
            {product.name}
          </Typography>
          <Typography variant="body2" color="text.secondary">
            {product.description}
          </Typography>
          <Typography component="p" color="text.primary" className={styles.price}>
            R$ {product.price.toFixed(2)}
          </Typography>
        </CardContent>
      </CardActionArea>
      <CardActions sx={{ px: 2, pb: 2 }}>
        <Button size="medium" color="primary" variant="contained" fullWidth>
          Adicionar ao Carrinho
        </Button>
      </CardActions>
    </Card>
  )
}