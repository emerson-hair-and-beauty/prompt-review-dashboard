import SearchBar from "@/components/ui/SearchBar";
import { Search } from "@mui/icons-material";
import { Box, Grid, Typography } from "@mui/material";
import ProductCard from "./ProductCard";

export default function SemanticSearch() {
  const products = [];
  return (
    <Box>
      <Typography variant="h6" gutterBottom>
        Semantic Search Overview
      </Typography>
      <Typography variant="body1">
        Lets you search the product catalog using natural language.
      </Typography>

      <SearchBar />

      <Grid container spacing={2}>
        {products.map((product) => (
          <Grid item>
            <ProductCard product={product} />
          </Grid>
        ))}
      </Grid>
    </Box>
  );
}
