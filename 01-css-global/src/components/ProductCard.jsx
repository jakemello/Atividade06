import { Card, CardActionArea, CardMedia, CardContent, Typography, CardActions, Button } from '@mui/material';

export default function ProductCard({ product }) {
  return (
    <Card sx={{
        transition: 'transform 0.3s ease, box-shadow 0.3s ease',
        '&:hover': {
            transform: 'translateY(-6px)',
            boxShadow: 10,
        }
    }}>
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
          <Typography variant="h5" component="p" sx={{ mt: 2, fontWeight: 'bold' }}>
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