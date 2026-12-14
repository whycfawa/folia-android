cmake_minimum_required(VERSION 3.22.1)
project(folia_vulkan)

add_library(folia_vulkan SHARED vulkan_stage.cpp)
add_library(folia_node SHARED node_start.cpp)
target_compile_features(folia_node PRIVATE cxx_std_20)

find_library(vulkan-lib vulkan)
find_library(android-lib android)
find_library(log-lib log)

target_link_libraries(folia_vulkan ${vulkan-lib} ${android-lib} ${log-lib})

add_library(libnode SHARED IMPORTED)
set_target_properties(libnode PROPERTIES
    IMPORTED_LOCATION ${CMAKE_CURRENT_SOURCE_DIR}/../jniLibs/${ANDROID_ABI}/libnode.so)

target_include_directories(folia_node PRIVATE ${CMAKE_CURRENT_SOURCE_DIR}/node/include/node)
target_link_libraries(folia_node libnode ${android-lib} ${log-lib})
