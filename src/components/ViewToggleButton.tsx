import { ToggleButton, ToggleButtonGroup, Box } from "@mui/material";
import { ViewList, ViewModule } from "@mui/icons-material";

interface Props {
  view: "list" | "grid";
  setView: (view: "list" | "grid") => void;
}

const ViewToggleButton: React.FC<Props> = ({ view, setView }) => {
  return (
    <Box sx={{ display: "flex", justifyContent: "center", mb: 3 }}>
      <ToggleButtonGroup
        value={view}
        exclusive
        onChange={(_, value) => value && setView(value)}
        sx={{
          "& .MuiToggleButton-root": {
            border: "2px solid #ddd",
            borderRadius: "25px !important",
            padding: "8px 16px",
            margin: "0 4px",
            transition: "all 0.3s ease",
            "&.Mui-selected": {
              background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
              color: "white",
              border: "2px solid transparent",
              "&:hover": {
                background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
              },
            },
            "&:hover": {
              borderColor: "#667eea",
            },
          },
        }}
      >
        <ToggleButton value="list" aria-label="list view">
          <ViewList sx={{ mr: 1 }} />
          List View
        </ToggleButton>
        <ToggleButton value="grid" aria-label="grid view">
          <ViewModule sx={{ mr: 1 }} />
          Grid View
        </ToggleButton>
      </ToggleButtonGroup>
    </Box>
  );
};

export default ViewToggleButton;

