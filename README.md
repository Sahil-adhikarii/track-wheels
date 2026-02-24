# TrackWheels

TrackWheels is a real-time tracking solution designed to monitor and display the live location of college transportation vehicles such as buses, vans, and vinger vehicles. This system improves transportation transparency and helps students and staff easily track vehicle movements using a web application.

# Project Overview

The system uses a GPS tracking device installed in each vehicle to continuously capture location data. These GPS coordinates are sent to a Firebase real-time database, from which the web application fetches and displays the live vehicle location on the map.

# Objectives

- Track college transport vehicles in real time

- Provide users with live vehicle location through a web application

- Improve transportation management and reduce waiting time

- Ensure a scalable and cloud-based tracking solution

# System Architecture

- GPS Tracker

- Installed inside college vehicles

- Captures real-time latitude and longitude

- Firebase Database

- Receives GPS coordinates from the tracker

- Stores and updates location data in real time

# Web Application

- Fetches vehicle location from Firebase

- Displays live tracking on the map interface

# Working Flow

- GPS tracker collects the vehicle’s current coordinates

- Coordinates are transmitted to Firebase

- Firebase updates the real-time database

- The web app retrieves the data

- Users can view the live vehicle location

# Key Features

- Real-time vehicle tracking

- Cloud-based data storage using Firebase

- User-friendly web application

- Supports multiple vehicle types

- Accurate GPS-based location updates

# Technologies Used

- GPS Module

- Firebase Realtime Database

- Web Application ( With React )

- Google Maps API

# Use Case

This system is ideal for college, campuses to manage transportation services efficiently and provide students and staff members with real-time vehicle route information.
