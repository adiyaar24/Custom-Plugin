import React from 'react';
import { useEntity } from '@backstage/plugin-catalog-react';
import { InfoCard } from '@backstage/core-components';
import { 
  Typography, 
  Box, 
  Chip,
  Accordion,
  AccordionSummary,
  AccordionDetails
} from '@mui/material';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';

interface RenderObjectProps {
  data: Record<string, any>;
  level?: number;
  maxLevel?: number;
}

const RenderObject: React.FC<RenderObjectProps> = ({ 
  data, 
  level = 0, 
  maxLevel = 3 
}) => {
  if (!data || typeof data !== 'object') {
    return <Typography variant="body2">No data available</Typography>;
  }

  if (level >= maxLevel) {
    return <Typography variant="body2" color="textSecondary">
      [Max nesting level reached]
    </Typography>;
  }

  const entries = Object.entries(data).filter(([_, value]) => value !== null && value !== undefined);

  if (entries.length === 0) {
    return <Typography variant="body2" color="textSecondary">No data available</Typography>;
  }

  return (
    <Box>
      {entries.map(([key, value]) => {
        if (value === null || value === undefined) return null;
        
        const isObject = typeof value === 'object' && !Array.isArray(value);
        const isArray = Array.isArray(value);
        
        return (
          <Box key={key} sx={{ mb: level === 0 ? 2 : 1 }}>
            {isObject ? (
              <Accordion 
                variant="outlined" 
                sx={{ 
                  boxShadow: 'none',
                  '&:before': { display: 'none' },
                  backgroundColor: level === 0 ? 'background.paper' : 'action.hover'
                }}
              >
                <AccordionSummary 
                  expandIcon={<ExpandMoreIcon />}
                  sx={{ 
                    minHeight: 48,
                    '& .MuiAccordionSummary-content': { 
                      alignItems: 'center' 
                    }
                  }}
                >
                  <Typography 
                    variant={level === 0 ? "h6" : "subtitle1"} 
                    sx={{ 
                      fontWeight: level === 0 ? 600 : 500,
                      textTransform: 'capitalize'
                    }}
                  >
                    {key.replace(/([A-Z])/g, ' $1').replace(/^./, str => str.toUpperCase())}
                  </Typography>
                  <Chip 
                    label={`${Object.keys(value).length} items`}
                    size="small" 
                    sx={{ ml: 2 }}
                    color="primary"
                    variant="outlined"
                  />
                </AccordionSummary>
                <AccordionDetails sx={{ pt: 0 }}>
                  <RenderObject 
                    data={value} 
                    level={level + 1} 
                    maxLevel={maxLevel} 
                  />
                </AccordionDetails>
              </Accordion>
            ) : isArray ? (
              <Box>
                <Typography 
                  variant="subtitle1" 
                  sx={{ 
                    fontWeight: 500, 
                    mb: 1,
                    textTransform: 'capitalize'
                  }}
                >
                  {key.replace(/([A-Z])/g, ' $1').replace(/^./, str => str.toUpperCase())}
                </Typography>
                <Box sx={{ ml: 2 }}>
                  {value.map((item: any, index: number) => (
                    <Chip
                      key={index}
                      label={String(item)}
                      size="small"
                      sx={{ mr: 1, mb: 1 }}
                      variant="outlined"
                    />
                  ))}
                </Box>
              </Box>
            ) : (
              <Box 
                sx={{ 
                  display: 'flex', 
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  py: 0.5,
                  borderBottom: level === 0 ? '1px solid' : 'none',
                  borderColor: 'divider'
                }}
              >
                <Typography 
                  variant="body1" 
                  sx={{ 
                    fontWeight: 500,
                    textTransform: 'capitalize',
                    minWidth: 120
                  }}
                >
                  {key.replace(/([A-Z])/g, ' $1').replace(/^./, str => str.toUpperCase())}:
                </Typography>
                <Typography 
                  variant="body2" 
                  sx={{ 
                    color: 'text.secondary',
                    fontFamily: 'monospace',
                    maxWidth: 300,
                    wordBreak: 'break-word'
                  }}
                >
                  {String(value)}
                </Typography>
              </Box>
            )}
          </Box>
        );
      })}
    </Box>
  );
};

export interface HarnessAdditionalInfoCardProps {
  /** Optional metadata path to render (defaults to entire metadata object) */
  metadataPath?: string;
  /** Card title (defaults to "Additional Information") */
  title?: string;
  /** Maximum nesting level for objects (defaults to 3) */
  maxLevel?: number;
}

export const HarnessAdditionalInfoCard = ({
  metadataPath,
  title = "Additional Information",
  maxLevel = 3
}: HarnessAdditionalInfoCardProps) => {
  const { entity } = useEntity();
  
  // Get data from specified path or entire metadata
  const getData = () => {
    if (!entity?.metadata) return null;
    
    if (metadataPath) {
      const path = metadataPath.split('.');
      let data: any = entity.metadata;
      
      for (const key of path) {
        if (data && typeof data === 'object' && key in data) {
          data = data[key];
        } else {
          return null;
        }
      }
      
      return data;
    }
    
    // Return metadata excluding standard Backstage fields
    const { name, namespace, uid, ...customMetadata } = entity.metadata;
    return customMetadata;
  };

  const data = getData();

  if (!data || (typeof data === 'object' && Object.keys(data).length === 0)) {
    return (
      <InfoCard title={title}>
        <Typography variant="body2" color="textSecondary">
          No additional information available
          {metadataPath && ` for path: ${metadataPath}`}
        </Typography>
      </InfoCard>
    );
  }

  return (
    <InfoCard title={title}>
      <RenderObject data={data} maxLevel={maxLevel} />
    </InfoCard>
  );
};
