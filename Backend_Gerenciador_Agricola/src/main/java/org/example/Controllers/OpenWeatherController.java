package org.example.Controllers;

import org.example.DTOs.OpenWeatherDTOs.OpenWeatherDTO;
import org.example.Services.OpenWeatherService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import static org.example.Constant.Constant.API_TEMP;

@RestController
@RequestMapping(API_TEMP)
@CrossOrigin(origins = "*")
public class OpenWeatherController {
    @Autowired
    OpenWeatherService openWeatherService;

    @GetMapping("/{city}")
    public OpenWeatherDTO getTemp(@PathVariable String city){
        return openWeatherService.getWeather(city);
    }
}
