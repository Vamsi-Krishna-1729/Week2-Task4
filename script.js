require([
  "esri/Map",
  "esri/views/MapView",
  "esri/layers/ImageryLayer",
  "esri/widgets/Legend",
  "esri/widgets/Expand"
], function (Map, MapView, ImageryLayer, Legend, Expand) {
  

  const layer = new ImageryLayer({
    url: "https://landsat2.arcgis.com/arcgis/rest/services/Landsat8_Views/ImageServer",

    rasterFunction: "NDVI Colorized",
  
    
    popupEnabled: true,
    popupTemplate: {
      title: "Landsat 8 NDVI",
      content: [
        {
          type: "fields",
          fieldInfos: [
            
            
            { fieldName: "Raster.ServicePixelValue.NDVI Raw", label: "NDVI (raw)", format: { digitSeparator: true, places: 3 } },
            
            { fieldName: "AcquisitionDate", label: "Acquisition Date", format: { dateFormat: "short-date-short-time" } },
            { fieldName: "CloudCover", label: "Cloud Cover (%)", format: { digitSeparator: true, places: 1 } },
            { fieldName: "SensorName", label: "Sensor" },
            { fieldName: "Name", label: "Scene ID" }
          ]
        },
        {
          type: "text",
          text:
            "NDVI uses Landsat 8 OLI bands: Red = Band 4 and NIR = Band 5. " +
            "This popup reads the raw NDVI value directly from the image service."
        }
      ]
    }
  });

  const map = new Map({
    basemap: "gray-vector",
    layers: [layer]
  });

  const view = new MapView({
    container: "viewDiv",
    map,
    
   
    center: [-93, 41], // lon, lat
    zoom: 6,
    popup: {
      dockEnabled: false
    }
  });

  
  
 
  const legend = new Legend({ view, layerInfos: [{ layer }] });
  const legendExpand = new Expand({
    view,
    content: legend,
    expanded: false
  });
  view.ui.add(legendExpand, "bottom-left");

 
  
  const rftSelect = document.getElementById("rft");
  rftSelect.addEventListener("change", () => {
    layer.rasterFunction = rftSelect.value;
    
  });

 
 
  view.whenLayerView(layer).then(() => {
    view.when(() => {
      setTimeout(() => {
        view.openPopup({
          location: view.center,
          fetchFeatures: true
        });
      }, 800);
    });
  });
});
