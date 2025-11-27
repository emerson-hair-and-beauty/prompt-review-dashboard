import { Card, CardContent, Typography } from "@mui/material";

export default function ProductCard({ product }) {
  return (
    <Card>
      <CardContent>
        <Typography>This product matches the semantic intent</Typography>
      </CardContent>
    </Card>
  );
}
