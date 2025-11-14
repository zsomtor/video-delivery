import React from "react";
import {
  Document,
  Page,
  Text,
  View,
  StyleSheet,
  Image,
} from "@react-pdf/renderer";
import { VideoIdea } from "@/types";

const styles = StyleSheet.create({
  page: {
    padding: 40,
    backgroundColor: "#FFFFFF",
    fontFamily: "Helvetica",
  },
  header: {
    marginBottom: 30,
    borderBottom: 3,
    borderBottomColor: "#1a4d2e",
    paddingBottom: 15,
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#0a0a0a",
    marginBottom: 5,
  },
  subtitle: {
    fontSize: 12,
    color: "#6b4423",
  },
  section: {
    marginBottom: 25,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#1a4d2e",
    marginBottom: 12,
    borderLeft: 4,
    borderLeftColor: "#6b4423",
    paddingLeft: 10,
  },
  text: {
    fontSize: 11,
    lineHeight: 1.6,
    color: "#0a0a0a",
    marginBottom: 8,
  },
  bulletPoint: {
    fontSize: 11,
    lineHeight: 1.6,
    color: "#0a0a0a",
    marginBottom: 6,
    marginLeft: 15,
  },
  titleVariation: {
    fontSize: 12,
    color: "#0a0a0a",
    marginBottom: 8,
    paddingLeft: 10,
    paddingVertical: 6,
    backgroundColor: "#f5f5f5",
    borderLeft: 2,
    borderLeftColor: "#1a4d2e",
  },
  thumbnailContainer: {
    marginBottom: 15,
  },
  thumbnailImage: {
    width: "100%",
    maxHeight: 200,
    objectFit: "contain",
    marginBottom: 8,
  },
  thumbnailText: {
    fontSize: 10,
    color: "#6b4423",
    fontStyle: "italic",
    marginBottom: 10,
    padding: 8,
    backgroundColor: "#f9f9f9",
  },
  subsection: {
    marginBottom: 15,
    paddingLeft: 10,
  },
  subsectionTitle: {
    fontSize: 14,
    fontWeight: "bold",
    color: "#6b4423",
    marginBottom: 8,
  },
  badge: {
    fontSize: 9,
    color: "#1a4d2e",
    backgroundColor: "#e8f5e9",
    padding: 4,
    borderRadius: 3,
    marginBottom: 5,
  },
  footer: {
    position: "absolute",
    bottom: 30,
    left: 40,
    right: 40,
    textAlign: "center",
    color: "#6b4423",
    fontSize: 9,
    borderTop: 1,
    borderTopColor: "#e0e0e0",
    paddingTop: 10,
  },
});

interface PDFDocumentProps {
  videoIdea: VideoIdea;
}

export const PDFDocument: React.FC<PDFDocumentProps> = ({ videoIdea }) => {
  return (
    <Document>
      <Page size="A4" style={styles.page}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.title}>Video Idea</Text>
          <Text style={styles.subtitle}>Professional Video Content Strategy</Text>
        </View>

        {/* Overview Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Overview</Text>
          <Text style={styles.text}>{videoIdea.overview}</Text>
        </View>

        {/* Proof/Reference Section */}
        {videoIdea.proof && videoIdea.proof.length > 0 && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Proof & References</Text>
            {videoIdea.proof.map((reference, index) => (
              <Text key={index} style={styles.bulletPoint}>
                • {reference}
              </Text>
            ))}
          </View>
        )}

        {/* Video Titles Section */}
        {videoIdea.titles && videoIdea.titles.length > 0 && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Video Title Variations</Text>
            {videoIdea.titles.map((title, index) => (
              <Text key={index} style={styles.titleVariation}>
                {index + 1}. {title}
              </Text>
            ))}
          </View>
        )}

        {/* Thumbnail Suggestions Section */}
        {videoIdea.thumbnailSuggestions &&
          videoIdea.thumbnailSuggestions.length > 0 && (
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Thumbnail Suggestions</Text>
              {videoIdea.thumbnailSuggestions.map((thumbnail, index) => (
                <View key={index} style={styles.thumbnailContainer}>
                  {thumbnail.type === "image" ? (
                    <>
                      <Image
                        src={thumbnail.content}
                        style={styles.thumbnailImage}
                        alt="Thumbnail suggestion"
                      />
                      {thumbnail.description && (
                        <Text style={styles.thumbnailText}>
                          {thumbnail.description}
                        </Text>
                      )}
                    </>
                  ) : (
                    <Text style={styles.thumbnailText}>{thumbnail.content}</Text>
                  )}
                </View>
              ))}
            </View>
          )}

        {/* Video Structure Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Video Structure</Text>

          {/* Hook */}
          <View style={styles.subsection}>
            <Text style={styles.subsectionTitle}>Hook (Opening)</Text>
            <Text style={styles.text}>{videoIdea.videoStructure.hook}</Text>
          </View>

          {/* Value */}
          <View style={styles.subsection}>
            <Text style={styles.subsectionTitle}>Value (Main Content)</Text>
            <Text style={styles.text}>{videoIdea.videoStructure.value}</Text>
          </View>

          {/* CTA */}
          <View style={styles.subsection}>
            <Text style={styles.subsectionTitle}>CTA (Call to Action)</Text>
            <Text style={styles.text}>{videoIdea.videoStructure.cta}</Text>
          </View>
        </View>

        {/* Footer */}
        <Text style={styles.footer}>
          Generated with Video Idea PDF Generator
        </Text>
      </Page>
    </Document>
  );
};
